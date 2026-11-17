---
lang: en-US
title: "Visually hide an element with CSS"
description: "Article(s) > Visually hide an element with CSS"
icon: fa-brands fa-css3-alt
category:
  - CSS
  - Article(s)
tag:
  - blog
  - piccalil.li
  - css
head:
  - - meta:
    - property: og:title
      content: "Article(s) > Visually hide an element with CSS"
    - property: og:description
      content: "Visually hide an element with CSS"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/piccalil.li/visually-hidden.html
prev: /programming/css/articles/README.md
date: 2020-08-04
isOriginal: false
author:
  - name: Andy Bell
    url: https://piccalil.li/author/andy-bell
cover: https://piccalil.b-cdn.net/api/og-image?slug=visually-hidden/
---

# {{ $frontmatter.title }} 관련

```component VPCard
{
  "title": "CSS > Article(s)",
  "desc": "Article(s)",
  "link": "/programming/css/articles/README.md",
  "logo": "/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

[[toc]]

---

<SiteInfo
  name="Visually hide an element with CSS"
  desc="undefined"
  url="https://piccalil.li/blog/visually-hidden"
  logo="https://piccalil.li/favicons/favicon.ico"
  preview="https://piccalil.b-cdn.net/api/og-image?slug=visually-hidden/"/>

If you hide an element with `display: none`, it can also hide it from assistive technology, such as screen readers.

Using a visually hidden utility, you get the best of both worlds. A visually hidden element *and* assistive technology can still access it.

```css
.visually-hidden {
  border: 0;
  clip: rect(0 0 0 0);
  height: auto;
  margin: 0;
  overflow: hidden;
  padding: 0;
  position: absolute;
  width: 1px;
  white-space: nowrap;
}
```

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "Visually hide an element with CSS",
  "desc": "undefined",
  "link": "https://chanhi2000.github.io/bookshelf/piccalil.li/visually-hidden.html",
  "logo": "https://piccalil.li/favicons/favicon.ico",
  "background": "rgba(253,208,0,0.2)"
}
```
