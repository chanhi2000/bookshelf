---
lang: en-US
title: "A Scroll-Driven Animation... with a Duration"
description: "Article(s) > A Scroll-Driven Animation... with a Duration"
icon: fa-brands fa-css3-alt
category:
  - CSS
  - Article(s)
tag:
  - blog
  - blog.master.dev
  - css
head:
  - - meta:
    - property: og:title
      content: "Article(s) > A Scroll-Driven Animation... with a Duration"
    - property: og:description
      content: "A Scroll-Driven Animation... with a Duration"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/blog.master.dev/a-scroll-driven-animation-with-a-duration.html
prev: /programming/css/articles/README.md
date: 2024-01-30
isOriginal: false
author:
  - name: Chris Coyier
    url: https://blog.master.dev/author/chriscoyier/
cover: https://blog.master.dev/wp-json/social-image-generator/v1/image/692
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
  name="A Scroll-Driven Animation... with a Duration"
  desc="Ryan Mulligan digs into a Jhey Tompkins Pen and discovers a neat little trick involving two @keyframe animations. The first is a ”trigger” animation that"
  url="https://blog.master.dev/a-scroll-driven-animation-with-a-duration/"
  logo="https://blog.master.dev/favicon.ico"
  preview="https://blog.master.dev/wp-json/social-image-generator/v1/image/692"/>

[<VPIcon icon="fas fa-globe"/>Ryan Mulligan digs into](https://ryanmulligan.dev/blog/scroll-triggered-animations-style-queries/) a [Jhey Tompkins Pen (<VPIcon icon="fa-brands fa-codepen"/>`jh3y`)](https://codepen.io/jh3y/pen/qBgRLxb) and discovers a neat little trick involving *two* @keyframe animations. The first is a “trigger” animation that triggers when a certain element comes into view, and flips a `--trigger` custom property. Via a Style Query, that triggers the actual animation.

Why bother? Scroll-driven animation durations are, well… scroll… driven. This trick severs that, so you can do stuff like “when this element comes into view, run this little animation over 600ms”, entirely in CSS.

::: info Jhey’s demo

<CodePen
  user="jh3y"
  slug-hash="qBgRLxb"
  title="Scroll Triggered Highlights w/ CSS Scroll Driven Animations"
  :default-tab="['css','result']"
  :theme="dark"/>

:::

::: info Ryan’s demo

<CodePen
  user="hexagoncircle"
  slug-hash="wvOPmGO"
  title="CSS scroll-triggered animations with style queries"
  :default-tab="['css','result']"
  :theme="dark"/>

:::

[![](https://i0.wp.com/blog.master.dev/wp-content/uploads/2024/01/scroll-thumb-1.jpg?fit=1000%2C500&quality=89&ssl=1&resize=350%2C200)](https://blog.master.dev/highlight-text-when-a-user-scrolls-down-to-that-piece-of-text/ "Highlight Text When a User Scrolls Down to That Piece of Text")

#### [Highlight Text When a User Scrolls Down to That Piece of Text](https://blog.master.dev/highlight-text-when-a-user-scrolls-down-to-that-piece-of-text/ "Highlight Text When a User Scrolls Down to That Piece of Text")

I was reading a great post on Lene Saile's blog and noticed a cool little design feature on her site that highlights a line of text once you scroll to it. Here's a video so you can see what I mean: The highlighted line is done with a element…

```component VPCard
{
  "title": "Edge to Edge Text",
  "desc": "A rather exceptional CSS trick discovered by Roman Komarov that uses scroll driven animations to resize lines of text to fit exactly to their container.",
  "link": "/blog.master.dev/edge-to-edge-text.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

```component VPCard
{
  "title": "Using CSS Scroll-Driven Animations for Section-Based Scroll Progress Indicators",
  "desc": "A scroll progress indicator is a pretty straightforward thing to build with a scroll()-style scroll-driven animation. But here, we'll build indicators for each section of a page using the view() style.",
  "link": "/blog.master.dev/using-css-scroll-driven-animations-for-section-based-scroll-progress-indicators.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "A Scroll-Driven Animation... with a Duration",
  "desc": "Ryan Mulligan digs into a Jhey Tompkins Pen and discovers a neat little trick involving two @keyframe animations. The first is a ”trigger” animation that",
  "link": "https://chanhi2000.github.io/bookshelf/blog.master.dev/a-scroll-driven-animation-with-a-duration.html",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```
