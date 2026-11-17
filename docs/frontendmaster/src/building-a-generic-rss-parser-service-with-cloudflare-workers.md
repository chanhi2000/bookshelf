---
lang: en-US
title: "Building a Generic RSS Parser Service with Cloudflare Workers"
description: "Article(s) > Building a Generic RSS Parser Service with Cloudflare Workers"
icon: fa-brands fa-cloudflare
category:
  - DevOps
  - Cloudflare
  - Article(s)
tag:
  - blog
  - blog.master.dev
  - devops
  - cloudflare
head:
  - - meta:
    - property: og:title
      content: "Article(s) > Building a Generic RSS Parser Service with Cloudflare Workers"
    - property: og:description
      content: "Building a Generic RSS Parser Service with Cloudflare Workers"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/blog.master.dev/building-a-generic-rss-parser-service-with-cloudflare-workers.html
prev: /devops/cloudflare/articles/README.md
date: 2024-01-17
isOriginal: false
author:
  - name: Chris Coyier
    url: https://blog.master.dev/author/chriscoyier/
cover: https://blog.master.dev/wp-json/social-image-generator/v1/image/545
---

# {{ $frontmatter.title }} 관련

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
  name="Building a Generic RSS Parser Service with Cloudflare Workers"
  desc="One job you're sure to do many, many times in your web development career is: Go get some data from a URL Parse it Return it If you're lucky, the data is"
  url="https://blog.master.dev/building-a-generic-rss-parser-service-with-cloudflare-workers/"
  logo="https://blog.master.dev/favicon.ico"
  preview="https://blog.master.dev/wp-json/social-image-generator/v1/image/545"/>

One job you’re sure to do many, many times in your web development career is:

1. Go get some data from a URL
2. Parse it
3. Return it

If you’re lucky, the data is JSON because it’s such a ubiquitous and predictable data format that nearly any language can deal with it. But the data could be an RSS feed, which is a format for syndicating article-like data. I love RSS, but the format is generally XML not JSON, which is a bit harder to deal with. And [<VPIcon icon="fas fa-globe"/>Raymond Camden has a good point](https://raymondcamden.com/2023/10/31/building-a-generic-rss-parser-service-with-cloudflare-workers):

::: *From Raymond Camden* (<VPIcon icon="fas fa-globe"/><code>aymondcamden.com</code>)

> … the *vast* majority of RSS feeds don’t specify a CORS header to allow remote scripts to load them

<SiteInfo
  name="Building a Generic RSS Parser Service with Cloudflare Workers"
  desc="Building a simple RSS parser API with Cloudflare Workers"
  url="https://raymondcamden.com/2023/10/31/building-a-generic-rss-parser-service-with-cloudflare-workers"
  logo="https://raymondcamden.com/favicon.ico"
  preview="https://static.raymondcamden.com/images/banners/cat_laptop.jpg"/>

:::

CORS is a browser-level protection that can be a pain to work around. Follow that link for Raymond’s great take on using a Cloudflare Worker (thus is server-side and doesn’t have CORS restrictions) to fetch and parse RSS.

[![](https://i0.wp.com/blog.master.dev/wp-content/uploads/2024/02/todo-thumb-1.jpg?fit=1000%2C500&quality=89&ssl=1&resize=350%2C200)](https://blog.master.dev/building-a-todo-app-from-scratch-step-3-basic-javascript-functionality/ "Building a TODO App from Scratch — Step 3 — Basic JavaScript Functionality")

#### [Building a TODO App from Scratch — Step 3 — Basic JavaScript Functionality](https://blog.master.dev/building-a-todo-app-from-scratch-step-3-basic-javascript-functionality/ "Building a TODO App from Scratch — Step 3 — Basic JavaScript Functionality")

We left off with a wireframe-y looking HTML-ized version of our design. Personally, I'm a little tempted to get some CSS on there, but let's hold off and do the very basic JavaScript functionality first. That will make it, ya know, actually functional, and having some of the interactive stuff…

[![](https://i0.wp.com/blog.master.dev/wp-content/uploads/2026/01/streamson.jpg?fit=500%2C500&quality=89&ssl=1&resize=350%2C200)](https://blog.master.dev/streaming-json-in-just-200-lines-of-javascript/ "Streaming JSON in just 200 lines of JavaScript")

#### [Streaming JSON in just 200 lines of JavaScript](https://blog.master.dev/streaming-json-in-just-200-lines-of-javascript/ "Streaming JSON in just 200 lines of JavaScript")

I feel like "streaming" will be more and more of a concept in 2026. We can stream HTML, but rarely do. With AI APIs these days, we're seeing streaming much more commonly. We want to see that LLM kick out an answer word-by-word, as the perceived performance is better that…

[![bright blue sky with fluffy white clouds](https://i0.wp.com/blog.master.dev/wp-content/uploads/2026/06/pexels-photo-29918492.jpeg?fit=1200%2C800&quality=89&ssl=1&resize=350%2C200)](https://blog.master.dev/implementing-standard-site/ "Implementing Standard.Site")

#### [Implementing Standard.Site](https://blog.master.dev/implementing-standard-site/ "Implementing Standard.Site")

If you're on Bluesky (like this site is!), you're using atproto. Standard.site is, as best I understand it, a userland agreed-upon schema for what certain stuff looks like on the protocol, like a "publication" and a "document". Mat is cautiously optimistic in trying to understand it: The most obvious use…

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "Building a Generic RSS Parser Service with Cloudflare Workers",
  "desc": "One job you're sure to do many, many times in your web development career is: Go get some data from a URL Parse it Return it If you're lucky, the data is",
  "link": "https://chanhi2000.github.io/bookshelf/blog.master.dev/building-a-generic-rss-parser-service-with-cloudflare-workers.html",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```
