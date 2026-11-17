---
lang: en-US
title: "How Rate Limiting Works: Token Bucket, Leaky Bucket, and Sliding Window Explained"
description: "Article(s) > How Rate Limiting Works: Token Bucket, Leaky Bucket, and Sliding Window Explained"
icon: fas fa-pen-ruler
category:
  - JavaScript
  - Design
  - System
  - Article(s)
tag:
  - blog
  - freecodecamp.org
  - js
  - javascript
  - design
  - system
head:
  - - meta:
    - property: og:title
      content: "Article(s) > How Rate Limiting Works: Token Bucket, Leaky Bucket, and Sliding Window Explained"
    - property: og:description
      content: "How Rate Limiting Works: Token Bucket, Leaky Bucket, and Sliding Window Explained"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/freecodecamp.org/how-rate-limiting-works-token-bucket-leaky-bucket-and-sliding-window-explained.html
prev: /programming/js/articles/README.md
date: 2026-12-16
isOriginal: false
author:
  - name: Rohit Lakhotia
    url: https://freecodecamp.org/news/author/rohitlakh/
cover: https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/6205892b-6126-46ca-8dee-55b59f6f89da.png
---

# {{ $frontmatter.title }} 관련

```component VPCard
{
  "title": "JavaScript > Article(s)",
  "desc": "Article(s)",
  "link": "/programming/js/articles/README.md",
  "logo": "/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

```component VPCard
{
  "title": "System Design > Article(s)",
  "desc": "Article(s)",
  "link": "/academics/system-design/articles/README.md",
  "logo": "/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

[[toc]]

---

<SiteInfo
  name="How Rate Limiting Works: Token Bucket, Leaky Bucket, and Sliding Window Explained"
  desc="Let's say you've just launched a public API. Your traffic is steady and everything is working as you expect. Then one consumer of the API keeps calling it in a loop. Within a few minutes, it's sending"
  url="https://freecodecamp.org/news/how-rate-limiting-works-token-bucket-leaky-bucket-and-sliding-window-explained"
  logo="https://cdn.freecodecamp.org/universal/favicons/favicon.ico"
  preview="https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/6205892b-6126-46ca-8dee-55b59f6f89da.png"/>

Let's say you've just launched a public API. Your traffic is steady and everything is working as you expect.

Then one consumer of the API keeps calling it in a loop. Within a few minutes, it's sending 5,000 requests per second. Your database and your server slow down, and all your other users begin to see timeouts.

**Rate limiting** can stop this from happening. It caps how many requests a client can make in a given period, so one buggy client can't take down the service for everyone else.

The idea is simple, but there're several ways to implement it, and each one behaves differently under bursty traffic. In this article, you'll learn how the four most common algorithms work:

1. Fixed window counter
2. Sliding window (log and counter variants)
3. Token bucket
4. Leaky bucket

For each one, you'll see how it works, a short JavaScript implementation, and where it stops working. At the end, there's a comparison table to help you choose the best approach for your project.

::: note Prerequisites

You should be comfortable reading basic JavaScript (classes, Map, Date.now()) and have a rough idea of what an HTTP API is. You don't need any prior knowledge of rate limiting.

:::

---

## What Is Rate Limiting?

A rate limiter sits in front of your service and answers this question for every incoming request: should this request be allowed right now, or rejected?

To answer the question, it needs a few pieces of information:

- A key that identifies who is making the request. This is usually an API key, a user ID, or an IP address.
- A limit, such as "100 requests per minute."
- Some state that tracks how much of that limit the key has already used.

When a client goes over its limit, the convention for HTTP APIs is to reject the request with status code `429 Too Many Requests`. Many APIs also send a `Retry-After` header that tells the client how long to wait before trying again.

One more term you'll see throughout this article is **burst**. A burst is a short spike of requests that arrive close together, like a page that fires 20 API calls the moment it loads.

A big part of choosing an algorithm comes down to one question: **how should bursts be treated**? Some algorithms allow them, some smooth them out, and some accidentally allow far more than you intended. And that last case is where we'll start.

---

## 1. Fixed Window Counter

The fixed window counter is the simplest rate limiter you can build. You divide time into fixed blocks (say, one minute each) and keep a counter per key for the current block. Each request adds one to the counter. If the counter is over the limit, the request is rejected. When the next minute starts, the counter resets to zero.

```js
class FixedWindowLimiter {
  constructor(limit, windowMs) {
    this.limit = limit;
    this.windowMs = windowMs;
    this.counters = new Map(); // key -> { window, count }
  }

  allow(key) {
    const window = Math.floor(Date.now() / this.windowMs);
    const entry = this.counters.get(key);

    if (!entry || entry.window !== window) {
      // First request in a new window: reset the count
      this.counters.set(key, { window, count: 1 });
      return true;
    }

    if (entry.count < this.limit) {
      entry.count++;
      return true;
    }

    return false;
  }
}

const limiter = new FixedWindowLimiter(100, 60_000); // 100 requests per minute
```

`Math.floor(Date.now() / this.windowMs)` turns the current timestamp into a window number. Every timestamp inside the same minute produces the same number, so they share one counter.

This is cheap: one number per key, and constant time per request. It's also easy to reason about, which is why you'll see it in a lot of real systems.

### The Boundary Problem

Fixed windows have one well-known flaw. Suppose your limit is 100 requests per minute, and a client sends:

- 100 requests at 12:00:59
- 100 requests at 12:01:00

The first batch comes at the end of the 12:00 window, and the second batch comes at the start of the 12:01 window. Each window sees exactly 100 requests, so every request is allowed.

![](https://cdn.hashnode.com/uploads/covers/5e67b2064d4d590c43258f2f/e8069ee7-e61a-40d9-9147-3045cac08c71.png)

But from your server's point of view, it just received 200 requests in about one second. That's bad because your limit is really a promise about load. You chose 100 per minute because that's what your servers and database can comfortably handle from one client when those requests are spread across the minute.

200 requests in a single second is a very different load. For that one second, the client is hitting you at around 200 requests per second, when 100 per minute averages out to less than 2 per second. A spike like that can use up your database connections, fill your worker pool, and slow down responses for every other user.

That's exactly the situation the rate limiter was supposed to prevent, and the next family of algorithms exists to fix this.

---

## 2. Sliding Window

A sliding window gets rid of the reset point. Instead of asking "how many requests happened during this calendar minute?", it asks "how many requests happened in the last 60 seconds, counting back from right now?" The window moves with every request, so there's no edge to exploit.

There are two common ways to build this:

### Sliding Window Log

The first way to build a sliding window is called a **sliding window log**. It's the exact approach, as opposed to the estimate you'll see in the next subsection. It keeps a record (a "log") of the time of every request it allowed, so it can count precisely how many of them fall inside the last 60 seconds.

```js
class SlidingWindowLog {
  constructor(limit, windowMs) {
    this.limit = limit;
    this.windowMs = windowMs;
    this.logs = new Map(); // key -> array of timestamps
  }

  allow(key) {
    const now = Date.now();
    const log = this.logs.get(key) ?? [];

    // Drop timestamps that have slid out of the window
    while (log.length > 0 && log[0] <= now - this.windowMs) {
      log.shift();
    }

    if (log.length < this.limit) {
      log.push(now);
      this.logs.set(key, log);
      return true;
    }

    this.logs.set(key, log);
    return false;
  }
}
```

Here's how the sliding window is calculated in that code, step by step:

1. Each key gets its own array of timestamps. New timestamps are always pushed onto the end, so the array stays sorted from oldest to newest.
2. When a request arrives, now this.windowMs is the start of the sliding window: the moment exactly 60 seconds ago. Any timestamp at or before that moment has slid out of the window.
3. The while loop removes timestamps from the front of the array while they're too old. Because the array is sorted, the first timestamp it finds inside the window means every timestamp after it is inside too, so the loop can stop there.
4. What's left in the array is exactly the requests allowed in the last 60 seconds. If there are fewer than limit, the new request is allowed and its timestamp is pushed. Otherwise it's rejected and nothing is recorded, so rejected requests don't count against the client.

Here's a worked example with a limit of 5 per minute. Requests were allowed at 12:00:10, 12:00:20, 12:00:30, 12:00:40 and 12:00:50.

- A new request arrives at 12:01:05. The window starts at 12:00:05, so all five timestamps are still inside it. The log is full, so this request is rejected.
- Another request arrives at 12:01:15. Now the window starts at 12:00:15, so the loop removes 12:00:10. Four timestamps remain, so this request is allowed and 12:01:15 is added to the log.

Notice that the window isn't tied to the clock's minutes at all. It's always the 60 seconds just before the current request, which is why there's no boundary for a client to exploit.

This is perfectly accurate. In the 12:00:59 / 12:01:00 example, the second batch of 100 would be rejected, because the first 100 are still inside the last 60 seconds.

![](https://cdn.hashnode.com/uploads/covers/5e67b2064d4d590c43258f2f/7bef10bf-c85b-4db3-8848-410d26c7d0be.png)

The cost is memory. A limit of 1,000 requests per hour means storing up to 1,000 timestamps per key. Multiply that by a million API keys and it gets expensive.

### Sliding Window Counter

The sliding window counter is a clever compromise. It keeps only two numbers per key, like the fixed window, but uses them to estimate what a true sliding window would see.

![](https://cdn.hashnode.com/uploads/covers/5e67b2064d4d590c43258f2f/cfcd5010-45ca-40d2-872c-24992fef7ff2.png)

It stores the count for the current fixed window and the count for the previous one. Then it assumes the previous window's requests were spread evenly across it, and counts only the part that still overlaps the last 60 seconds:

![Formula: estimated count equals previous window count times (window length minus time elapsed in the current window) divided by window length, plus current window count.](https://cdn.hashnode.com/uploads/covers/5e67b2064d4d590c43258f2f/54fb6f8a-9cbc-4dda-8de5-4a6c6b146973.png)

In words: the estimated count equals the previous window's count, multiplied by the fraction of the previous window that still overlaps the last 60 seconds, plus the current window's count. That fraction is the window length minus the time already elapsed in the current window, divided by the window length. As plain code, it's:

```js
estimated = previous * ((windowMs - elapsed) / windowMs) + current;
```

Here's a worked example. Your limit is 100 per minute. The previous minute had 80 requests. You're 15 seconds into the current minute, and it has 30 requests so far.

The sliding window covers the last 45 seconds of the previous minute, which is 75% of it. So the estimate is 80 × 0.75 + 30 = 90. That's under 100, so the request is allowed.

```js
class SlidingWindowCounter {
  constructor(limit, windowMs) {
    this.limit = limit;
    this.windowMs = windowMs;
    this.state = new Map(); // key -> { window, current, previous }
  }

  allow(key) {
    const now = Date.now();
    const window = Math.floor(now / this.windowMs);
    let s = this.state.get(key);

    if (!s) {
      s = { window, current: 0, previous: 0 };
      this.state.set(key, s);
    }

    if (s.window !== window) {
      // Roll over. If more than one window passed, the old count is stale.
      s.previous = window === s.window + 1 ? s.current : 0;
      s.current = 0;
      s.window = window;
    }

    const elapsed = now - window * this.windowMs;
    const weight = (this.windowMs - elapsed) / this.windowMs;
    const estimated = s.previous * weight + s.current;

    if (estimated < this.limit) {
      s.current++;
      return true;
    }

    return false;
  }
}
```

It's an approximation, because real traffic isn't spread evenly. But it closes the boundary loophole almost entirely while using the same tiny amount of memory as a fixed window. That trade-off is why it's a popular choice for large-scale API rate limiting.

---

## 3. Token Bucket

The window-based algorithms all count requests. The token bucket thinks about the problem differently: it gives each client a budget that refills over time.

![](https://cdn.hashnode.com/uploads/covers/5e67b2064d4d590c43258f2f/2f2ebd1f-40b5-427f-a62c-8c8fefe5d6ac.png)

Picture a bucket that holds tokens:

- The bucket has a maximum **capacity**, say 10 tokens.
- Tokens drip in at a steady **refill rate**, say 1 token per second.
- Every request must take one token out of the bucket to proceed.
- If the bucket is empty, the request is rejected.
- If the bucket is already full, new tokens overflow and are lost.

Those two numbers control two different things, and that's what makes this algorithm useful:

- The refill rate sets the long-term average. At 1 token per second, a client can't sustain more than 60 requests per minute, no matter what.
- The capacity sets the maximum burst. A client that has been idle for a while has a full bucket of 10 tokens, so it can fire 10 requests instantly. After that, it's limited to the refill rate.

This matches how real clients behave. A user opens your app, it makes a burst of calls to load the page, and then it goes quiet. The token bucket lets that burst through while still capping sustained abuse.

You can checkout this [<VPIcon icon="fas fa-globe"/>interactive token bucket visualizer](https://scaleengineer.com/algorithms/token-bucket) that can help you understand Token Bucket in detail.

### Implementing it Without a Timer

You might think you need a background timer that adds a token every second. But you don't. Instead, you just store the token count and the time you last updated it. When a request arrives, you calculate how many tokens *would have* dripped in since then, add them (capped at capacity), and then check.

```js
class TokenBucket {
  constructor(capacity, refillPerSecond) {
    this.capacity = capacity;
    this.refillPerMs = refillPerSecond / 1000;
    this.buckets = new Map(); // key -> { tokens, lastRefill }
  }

  allow(key) {
    const now = Date.now();
    const bucket = this.buckets.get(key) ?? {
      tokens: this.capacity, // new clients start with a full bucket
      lastRefill: now,
    };

    // Add the tokens that dripped in since the last request
    const elapsed = now - bucket.lastRefill;
    bucket.tokens = Math.min(
      this.capacity,
      bucket.tokens + elapsed * this.refillPerMs
    );
    bucket.lastRefill = now;
    this.buckets.set(key, bucket);

    if (bucket.tokens >= 1) {
      bucket.tokens -= 1;
      return true;
    }

    return false;
  }
}

const limiter = new TokenBucket(10, 1); // bursts of 10, then 1 request/second
```

This "lazy refill" trick is what makes the token bucket practical. Each key needs only two numbers, and each request does a little arithmetic. There's no timer or per-request storage.

Tokens can also be fractional. If 500 ms have passed at 1 token per second, the bucket gains 0.5 tokens. That's why the check is `tokens >= 1` rather than `tokens > 0`.

### Variations

A nice property of the token bucket is that requests don't have to cost exactly one token. An expensive endpoint, like a search or a file export, can cost 5 tokens while a cheap one costs 1. This lets you protect your system based on actual load, not just request count.

The token bucket is one of the most widely used rate limiting algorithms. Many cloud API gateways describe their throttling settings as a steady-state rate plus a burst limit, which are exactly the refill rate and the capacity.

---

## 4. Leaky Bucket

The leaky bucket sounds like the token bucket's twin, and in one form it nearly is. But it's usually used for a different goal: making traffic flow out at a steady rate.

![](https://cdn.hashnode.com/uploads/covers/5e67b2064d4d590c43258f2f/4273a074-1b32-45d6-8c03-0952d24179b1.png)

Picture a bucket with a small hole in the bottom:

- Each incoming request pours some water into the bucket.
- Water leaks out of the hole at a constant rate.
- If a request would make the bucket overflow, it's rejected.

No matter how unevenly water pours in, it always leaks out at the same steady rate. That's the key idea: the leaky bucket **smooths** traffic, where the token bucket **permits** bursts.

### Two Ways to Use a Leaky Bucket

The leaky bucket shows up in two forms, and you should learn how to distinguish them.

#### 1. As a queue.

Incoming requests wait in a fixed-size queue, and a worker processes them at a constant rate, say one every 100 ms. If the queue is full, new requests are dropped.

Here the bucket is literally a queue, and the output is perfectly even. This is useful when the thing behind the limiter can only handle a fixed pace, like a third-party API with a strict quota or a slow downstream service.

Here's an example. Say you call a payments API that allows at most 10 requests per second, and your app sometimes produces bursts of 80 calls at once. You can put a leaky bucket queue in front of it that releases one request every 100 ms and holds at most 50 waiting requests:

```js
class LeakyBucketQueue {
  constructor(capacity, leakIntervalMs, handler) {
    this.capacity = capacity;
    this.handler = handler;
    this.queue = [];

    // The "leak": release one request at a fixed pace
    this.timer = setInterval(() => this.leak(), leakIntervalMs);
  }

  submit(request) {
    if (this.queue.length >= this.capacity) {
      return false; // Bucket is full: reject
    }
    this.queue.push(request);
    return true;
  }

  leak() {
    const next = this.queue.shift();
    if (next) {
      this.handler(next);
    }
  }

  stop() {
    clearInterval(this.timer);
  }
}

const sendToPaymentsApi = (req) => console.log(`${Date.now()} sent request ${req.id}`);
const bucket = new LeakyBucketQueue(50, 100, sendToPaymentsApi);

// A burst of 80 requests arrives at once
for (let id = 1; id <= 80; id++) {
  if (!bucket.submit({ id })) {
    console.log(`rejected request ${id}`);
  }
}
```

When you run this, requests 51 to 80 are rejected straight away, because the queue only holds 50. Requests 1 to 50 are then sent one every 100 ms, so the payments API sees a smooth 10 per second instead of a spike of 80. The trade-off is waiting time. Request 50 sits in the queue for about 5 seconds (50 × 100 ms) before it's sent. The capacity controls that: a bigger queue rejects fewer requests but makes the last ones wait longer.

#### 2. As a meter.

Instead of queueing, you track a "water level" per key and reject requests that would overflow it. The request is handled immediately or not at all.

```js
class LeakyBucket {
  constructor(capacity, leakPerSecond) {
    this.capacity = capacity;
    this.leakPerMs = leakPerSecond / 1000;
    this.buckets = new Map(); // key -> { level, lastLeak }
  }

  allow(key) {
    const now = Date.now();
    const bucket = this.buckets.get(key) ?? { level: 0, lastLeak: now };

    // Drain the water that leaked out since the last request
    const elapsed = now - bucket.lastLeak;
    bucket.level = Math.max(0, bucket.level - elapsed * this.leakPerMs);
    bucket.lastLeak = now;
    this.buckets.set(key, bucket);

    if (bucket.level + 1 <= this.capacity) {
      bucket.level += 1;
      return true;
    }

    return false;
  }
}
```

If you compare this to the token bucket code, you'll notice it's the same logic upside down.

The token bucket starts full and drains as requests arrive. The leaky meter starts empty and fills as requests arrive. A leaky bucket meter with capacity 10 and a leak rate of 1 per second accepts and rejects exactly the same requests as a token bucket with capacity 10 and a refill rate of 1 per second.

So the real difference between them is what you *do with the requests.* If you queue them and release them at a fixed pace, you're shaping traffic with a leaky bucket. If you let allowed requests through immediately, you're using a token bucket.

---

## Which One Should You Use?

Here's how the algorithms compare side by side:

| Algorithm | Memory per key | Accuracy | How it treats bursts | Good fit for |
| --- | --- | --- | --- | --- |
| Fixed window | 2 numbers | Low: up to 2x the limit at window edges | Allows them, including the edge loophole | Internal tools, rough quotas, quick prototypes |
| Sliding window log | One timestamp per request | Exact | Never exceeds the limit in any window | Low-volume limits where precision matters, like login attempts |
| Sliding window counter | 3 numbers | Close approximation | Mostly blocks the edge loophole | Public APIs at scale |
| Token bucket | 2 numbers | Exact for its model | Allows bursts up to the capacity | User-facing APIs with bursty clients |
| Leaky bucket (queue) | A queue of requests | Exact output rate | Smooths them into a steady stream | Protecting a downstream service with a fixed pace |

If you just want a default, here's a reasonable rule of thumb:

- Building a typical API? Start with a token bucket. It's cheap, it handles real-world bursty traffic gracefully, and its two settings are easy to explain to your users.
- Need a hard "no more than N in any rolling window" guarantee? Use a sliding window counter, or the log version if the limit is small.
- Calling something that can only take a fixed pace? Put a leaky bucket queue in front of it.
- Need something working in ten minutes? A fixed window is fine, as long as you're okay with the edge case.

---

## Taking It to Production

The code in this article stores state in a JavaScript `Map`, which is great for learning. In a real deployment, a few more things come up.

### Multiple Servers Need Shared State

If your API runs on four servers behind a load balancer, each one has its own `Map`. A client limited to 100 requests per minute could get 100 on each server, or 400 in total.

The usual fix is to keep the counters in a shared, fast store like Redis. A fixed window is only a couple of commands:

```js
async function allowFixedWindow(redis, key, limit, windowSeconds) {
  const window = Math.floor(Date.now() / 1000 / windowSeconds);
  const redisKey = `ratelimit:${key}:${window}`;

  const count = await redis.incr(redisKey);
  if (count === 1) {
    // First request in this window: let the key clean itself up
    await redis.expire(redisKey, windowSeconds);
  }

  return count <= limit;
}
```

`INCR` is atomic in Redis, so two servers incrementing at the same moment won't lose a count.

Algorithms that read a value, do some math, and write it back (like the token bucket) need more care. If two servers read the same token count at the same time, both may let a request through when only one token was left. The common solution is to run the read-calculate-write step as a single Lua script inside Redis, which executes atomically.

### Tell Clients Where They Stand

A good rate limiter doesn't just reject requests. It tells clients how close they are to the limit so well-behaved clients can slow down on their own. Many APIs send headers like these with every response:

```plaintext
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 37
X-RateLimit-Reset: 1764331260
```

There's also an IETF draft that standardizes this as `RateLimit` and `RateLimit-Policy` headers, so check it out if you're designing a new API. And when you do reject a request, send `429` with a `Retry-After` header.

### Other Things to Decide:

- **What's the key?** Limiting by IP address is easy but unfair to users behind a shared office or mobile network. Limiting by API key or user ID is fairer, when you have one.
- **Clean up old state.** An in-memory `Map` grows forever unless you evict idle keys. Redis keys with an expiry handle this for you.
- **Fail open or fail closed?** If your Redis instance goes down, do you allow all requests or block them? Most public APIs fail open, because a short window without limits is better than a full outage.
- **You may not need to build it.** Reverse proxies and API gateways often ship rate limiting built in. For example, nginx's `limit_req` module uses the leaky bucket method. Prefer those before writing your own.

---

## Conclusion

Rate limiting comes down to one decision made thousands of times a second: allow or reject. The algorithm you choose decides how that decision feels to your users.

- A **fixed window** is simple but leaks double the limit at window edges.
- A **sliding window** closes that gap, exactly with a log or cheaply with a weighted counter.
- A **token bucket** allows natural bursts while capping the long-term rate, which makes it the default for most APIs.
- A **leaky bucket** smooths traffic into a steady stream when the system behind it needs a fixed pace.

The best way to really understand these methods is to try them. Copy one of the classes above, call `allow()` in a loop with different delays, and watch which requests get rejected.

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "How Rate Limiting Works: Token Bucket, Leaky Bucket, and Sliding Window Explained",
  "desc": "Let's say you've just launched a public API. Your traffic is steady and everything is working as you expect. Then one consumer of the API keeps calling it in a loop. Within a few minutes, it's sending",
  "link": "https://chanhi2000.github.io/bookshelf/freecodecamp.org/how-rate-limiting-works-token-bucket-leaky-bucket-and-sliding-window-explained.html",
  "logo": "https://cdn.freecodecamp.org/universal/favicons/favicon.ico",
  "background": "rgba(10,10,35,0.2)"
}
```
