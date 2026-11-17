---
lang: en-US
title: "Key-Value Storage in Cloudflare Workers"
description: "Article(s) > Key-Value Storage in Cloudflare Workers"
icon: fa-brands fa-cloudflare
category:
  - Node.js
  - DevOps
  - Cloudflare
  - Article(s)
tag:
  - blog
  - blog.master.dev
  - node
  - nodejs
  - node-js
  - devops
  - cloudflare
head:
  - - meta:
    - property: og:title
      content: "Article(s) > Key-Value Storage in Cloudflare Workers"
    - property: og:description
      content: "Key-Value Storage in Cloudflare Workers"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/blog.master.dev/key-value-storage-in-cloudflare-workers.html
prev: /devops/cloudflare/articles/README.md
date: 2026-12-14
isOriginal: false
author:
  - name: Adam Rackis
    url: https://blog.master.dev/author/adamrackis/
cover: https://blog.master.dev/wp-json/social-image-generator/v1/image/12476
---

# {{ $frontmatter.title }} 관련

```component VPCard
{
  "title": "Node.js > Article(s)",
  "desc": "Article(s)",
  "link": "/programming/js-node/articles/README.md",
  "logo": "/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

```component VPCard
{
  "title": "Cloudflare > Article(s)",
  "desc": "Article(s)",
  "link": "/devops/cloudflare/articles/README.md",
  "logo": "/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

[[toc]]

---

<SiteInfo
  name="Key-Value Storage in Cloudflare Workers"
  desc="Cloudflare's KV storage gives Workers a globally available, low-latency way to look up values by key. Here's how to set it up, read and write values, keep the worker alive with waitUntil, and where eventual consistency makes it the wrong tool."
  url="https://blog.master.dev/key-value-storage-in-cloudflare-workers/"
  logo="https://blog.master.dev/favicon.ico"
  preview="https://blog.master.dev/wp-json/social-image-generator/v1/image/12476"/>

Cloudflare is my favorite application deployment platform. I’ve written about it [**a**](/blog.master.dev/introduction-to-cloudflare-workers-for-web-apps.md) [**few**](/blog.master.dev/cloudflare-workers-and-hyperdrive-with-tanstack-start.md) [**times**](/blog.master.dev/durable-objects-on-cloudflare.md) in the past.

In short, it provides a serverless primitive called “Workers” to serve your web app, similar to AWS Lambda—except much better. Cloudflare Workers run on V8 isolates, which have extremely low latency and spin up quickly, with substantially less of the cold start cost Lambda is known for.

The posts linked above introduced Workers, the closely related Durable Objects, and some other goodies like Cloudflare’s database connector, Hyperdrive.

Cloudflare offers many other features and services, and this post is about one of their simpler but highly useful ones: key-value storage.

Let’s go.

---

## KV Storage

Cloudflare’s KV storage is a globally available, low-latency storage mechanism. You provide a key, and it quickly fetches the value you’ve saved under that key. In my testing, cached reads reliably took single-digit ms time. Cold reads were naturally slower but still high double digits.

There’s also an API to save values under a key, optionally with an expiration time. Saving is much more time-consuming than reading, but hopefully you won’t need to block on saves—and we’ll look at a trick to keep your worker alive until the save is complete.

But these fast read times come at a tradeoff: eventual consistency. Writes, updates, and deletes can [<VPIcno icon="fa-brands fa-cloudflare"/>take up to 60 seconds](https://developers.cloudflare.com/kv/concepts/how-kv-works#performance) to propagate globally throughout Cloudflare’s storage network—though they’ll usually be visible and updated immediately in the same region where the mutation is made (although reads can choose to cache values for longer, depending on the `cacheTtl` values passed).

So be careful about using this tool for use cases which require strong consistency or transactional guarantees.

---

## Installation

Your agent will likely set up everything you need, but if you’re curious, there’s a Wrangler command you can run to create a KV namespace.

```sh
npx wrangler kv namespace create KV_AUTH
```

That returns this amazingly clear response:

```plaintext
 ⛅️ wrangler 4.158.0
────────────────────
Resource location: remote

🌀 Creating namespace with title "KV_AUTH"
✨ Success!
To access your new KV Namespace in your Worker, add the following snippet to your configuration file:
{
  "kv_namespaces": [
    {
      "binding": "KV_AUTH",
      "id": "d468944f549b4ddcbe28d45350910118"
    }
  ]
}
? Would you like Wrangler to add it on your behalf? › (Y/n)
```

Go ahead and hit Y, keep the default binding name, and your Wrangler configuration file should be updated.

![A diff of the Wrangler configuration file showing a newly added KV namespace entry with the binding KV_AUTH and its id.](https://i0.wp.com/blog.master.dev/wp-content/uploads/2026/12/cloudflare-kv-wrangler-config.jpg?resize=622%2C146&quality=89&ssl=1)

Refresh your Cloudflare types with this command:

```sh
npx wrangler types
```

And just like that, your `env` object should now have a `KV_AUTH` value with the KV API. Let’s take a look.

---

## Our Use Case

For my side projects, I typically bypass the assigned, unique user ID auth libraries like Better Auth create, and instead use the underlying OAuth provider’s (i.e., Google) `accountId`. This isn’t the best idea, since different providers could *theoretically* have identical identifiers for different users, but for a side project that only uses Google auth, it’s good enough, and it has the happy side effect of allowing you to change auth libraries easily, which I’ve experienced when moving from next-auth to Auth.js, and eventually to Better Auth.

This means I’m constantly looking up the correct `userId` from my auth database: KV storage is a perfect, fast alternative to read those values.

### Reading Values

When a user logs in, I need their `userId`, which I add to my web app’s context. The session object Better Auth creates has a user object with an `id`, but again, that’s the assigned, unique `userId`; I want the underlying Google account ID.

I can hopefully retrieve it from KV storage like so:

```ts
let userId: string | null = await env.KV_AUTH.get(kvUserAccountKey(session.user.id), { cacheTtl: 60 });
```

Note the `cacheTtl` property. This tells Cloudflare how long to cache this value for. If you omit it, the default is 60 seconds; if you choose to provide it, the *minimum* value is 30 seconds. In this case, I’m keeping the explicit minute. While the data do not change, and a higher value might seem sensible, it’s worth remembering that even negative lookups are subject to this same cache expiration.

So if I look up a user who I haven’t cached this value for yet, and get `null` back, that same `cacheTtl` will apply to that `null` result. We do immediately set the value with `put`, and this value will usually be visible in the same geographic Cloudflare location immediately, and up to a minute elsewhere.

But an occasional cold read from actual storage—with the concomitant database query—is usually an acceptable tradeoff for caching like this.

When the value we read above is `null`, I query my underlying database.

```ts
if (!userId) {
  const [loggedInAccount] = await db.select().from(account).where(eq(account.userId, session.user.id));

  userId = loggedInAccount.accountId;

  // TODO: save the id in KV storage for next time
}
```

### Saving in KV Storage

We want to save the queried value into KV storage for next time, to avoid the database query. And for that, we use `env.KV_AUTH.put`.

This is a much slower operation than reading, so make sure you don’t `await` it unless necessary. If you’re saving your user’s account settings, you probably want to `await` it so you can tell the user the operation succeeded. But in this case, for a value that’s just being cached optimistically for performance, we can fire and forget.

But we want to ensure that the worker itself stays alive long enough for the save to finish.

For that, Cloudflare has the `waitUntil` helper. We’ll import it.

```ts
import { waitUntil } from "cloudflare:workers";
```

Then we’ll wrap the call to `put`:

```ts
if (!userId) {
  // ...

  waitUntil(
    env.KV_AUTH.put(kvUserAccountKey(session.user.id), loggedInAccount.accountId, {
      expirationTtl: 60 * 60 * 24 * 30,
    }),
  );
}
```

The `expirationTtl` setting tells Cloudflare how long to keep this value in its distributed storage. Again, these data do not change, so we’ll keep it around for a full month.

### Saving Limitations

Cloudflare limits you to one write per second, per KV key. This isn’t really a problem for us: we only write the value when we encounter a cache miss, and if a user makes two requests in immediate succession, before any value has been cached, and also before the first write becomes visible, then one of those writes failing won’t really affect anything serious.

But this does illustrate an important limitation with KV storage: it’s not suitable for rapidly changing values.

### Deleting

Unsurprisingly, our `env.KV_AUTH` object also has a `delete` method for removing items from our KV storage. We didn’t need it in this case, but it’s there if you do.

::: tip Other Use Cases

There are many other use cases KV storage is useful for. Basically anything you want looked up quickly, via a simple key, for which eventual consistency is acceptable. This use case was a bit uncommon, but hopefully it was more interesting than the canonical caching or user configuration examples every other introduction would use.

:::

---

## Wrapping Up

KV storage in Cloudflare is a nice quality of life feature for Worker-based web apps (and Durable Objects). Having a way to quickly look up state in an otherwise serverless environment can come in handy. Keep it in mind for the next time you have a use case that fits.

```component VPCard
{
  "title": "Introduction to Cloudflare Workers for Web Apps",
  "desc": "Maybe you don't need a traditional server to run a web app that needs a node server backend. Maybe the requests that need that can go to a cloud function on demand. ",
  "link": "/blog.master.dev/introduction-to-cloudflare-workers-for-web-apps.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

```component VPCard
{
  "title": "Cloudflare Workers and Hyperdrive with SvelteKit",
  "desc": "In which Adam highlights the integration process and notes some challenges compared to the TanStack setup we covered shortly ago.",
  "link": "/blog.master.dev/cloudflare-workers-and-hyperdrive-with-sveltekit.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

```component VPCard
{
  "title": "Cloudflare Workers and Hyperdrive with TanStack Start",
  "desc": "In Part 2 of the series on using Cloudflare with Web Apps, the focus is on setting up a database and addressing key issues like performance and connection management.",
  "link": "/blog.master.dev/cloudflare-workers-and-hyperdrive-with-tanstack-start.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "Key-Value Storage in Cloudflare Workers",
  "desc": "Cloudflare's KV storage gives Workers a globally available, low-latency way to look up values by key. Here's how to set it up, read and write values, keep the worker alive with waitUntil, and where eventual consistency makes it the wrong tool.",
  "link": "https://chanhi2000.github.io/bookshelf/blog.master.dev/key-value-storage-in-cloudflare-workers.html",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```
