---
lang: en-US
title: "What is Serverless?"
description: "Article(s) > What is Serverless?"
icon: fas fa-
category:
  - DevOps
  - Article(s)
tag:
  - blog
  - digitalocean.com
  - devops
head:
  - - meta:
    - property: og:title
      content: "Article(s) > What is Serverless?"
    - property: og:description
      content: "What is Serverless?"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/digitalocean.com/what-is-serverless.html
prev: /devops/articles/README.md
date: 2022-05-24
isOriginal: false
author: Alex Garnett
cover: https://digitalocean.com/_next/static/media/intro-to-cloud.d49bc5f7.jpeg
---

# {{ $frontmatter.title }} 관련

```component VPCard
{
  "title": "DevOps > Article(s)",
  "desc": "Article(s)",
  "link": "/devops/articles/README.md",
  "logo": "/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

[[toc]]

---

<SiteInfo
  name="What is Serverless?"
  desc="This DigitalOcean Community Glossary entry provides a short introduction to serverless computing and links to related resources. "
  url="https://digitalocean.com/community/tutorials/what-is-serverless"
  logo="https://digitalocean.com/_do-www-marketing/9de6d707/_next/static/media/favicon.91372345.svg"
  preview="https://digitalocean.com/_next/static/media/intro-to-cloud.d49bc5f7.jpeg"/>

*Serverless* architecture allows backend web services to be implemented on an as-needed basis. Rather than needing to maintain your own server configuration, architecting your software for serverless providers can minimize the overhead involved. Serverless applications are typically deployed from a Git repository into an environment that can scale up or down as needed.

This means that serverless functions can effectively “scale to zero” – a function or endpoint should consume no resources at all as long as it is not being accessed. A serverless application can be a single function, written in a language that is interpreted by your serverless computing provider (usually *Go*, *Python*, and *JavaScript*), as long as it can `return` some output. Although each serverless computing platform is essentially proprietary in terms of its runtime environment, they implement similar tools and similar principles.

::: info

To learn more about Serverless functions, you can refer to the following resources:

- [<VPIcon icon="fa-brands fa-digital-ocean"/>How To Write a Serverless Function](https://digitalocean.com/community/conceptual-articles/how-to-write-a-serverless-function)
- [<VPIcon icon="fa-brands fa-digital-ocean"/>Best Practices for Rearchitecting Monolithic Applications to Microservices](https://digitalocean.com/community/conceptual-articles/rearchitecting-monolithic-applications-to-microservices)
- All tutorials under the [<VPIcon icon="fa-brands fa-digital-ocean"/>serverless](https://digitalocean.com/community/tags/serverless) tag

:::

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "What is Serverless?",
  "desc": "This DigitalOcean Community Glossary entry provides a short introduction to serverless computing and links to related resources. ",
  "link": "https://chanhi2000.github.io/bookshelf/digitalocean.com/what-is-serverless.html",
  "logo": "https://digitalocean.com/_do-www-marketing/9de6d707/_next/static/media/favicon.91372345.svg",
  "background": "rgba(44,103,246,0.2)"
}
```
