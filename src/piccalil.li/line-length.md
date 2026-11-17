---
lang: en-US
title: "Limit line lengths to increase readability"
description: "Article(s) > Limit line lengths to increase readability"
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
      content: "Article(s) > Limit line lengths to increase readability"
    - property: og:description
      content: "Limit line lengths to increase readability"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/piccalil.li/line-length.html
prev: /programming/css/articles/README.md
date: 2020-07-07
isOriginal: false
author:
  - name: Andy Bell
    url: https://piccalil.li/author/andy-bell
cover: https://piccalil.b-cdn.net/api/og-image?slug=line-length/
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
  name="Limit line lengths to increase readability"
  desc="It’s a really good idea to limit your line-lengths to increase readability. Use the ch unit, which is equal to the width of a 0 character in the rendered font."
  url="https://piccalil.li/blog/line-length"
  logo="https://piccalil.li/favicons/favicon.ico"
  preview="https://piccalil.b-cdn.net/api/og-image?slug=line-length/"/>

It’s a *really* good idea to limit your line-lengths to increase readability. Use the [<VPIcon icon="fas fa-globe"/>ch unit](https://every-layout.dev/rudiments/units/), which is equal to the width of a `0` character in the rendered font.

It’s recommended to keep flow content, like articles to between `60-75ch`. This all very much depends on your typeface and size, though, so it’s something to visually tweak.

::: note FYI

This site uses `65ch`, which is nearer the lower-end of the scale. It all comes down to a combination of rules—like in this quick tip—and visual tweaks.

:::

Here’s how you do it with CSS and for this demo, we’ll target the `<article>` element, globally:

```css
article {
  max-width: 60ch;
}
```

This is the sort of tiny tweak that can really make a huge, positive impact on your user’s experience.

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "Limit line lengths to increase readability",
  "desc": "undefined",
  "link": "https://chanhi2000.github.io/bookshelf/piccalil.li/line-length.html",
  "logo": "https://piccalil.li/favicons/favicon.ico",
  "background": "rgba(253,208,0,0.2)"
}
```
