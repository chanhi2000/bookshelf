---
lang: en-US
title: "CSS text-box"
description: "Article(s) > CSS text-box"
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
      content: "Article(s) > CSS text-box"
    - property: og:description
      content: "CSS text-box"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/blog.master.dev/css-text-box.html
prev: /programming/css/articles/README.md
date: 2024-12-27
isOriginal: false
author:
  - name: Chris Coyier
    url: https://blog.master.dev/author/chriscoyier/
cover: https://blog.master.dev/wp-json/social-image-generator/v1/image/4884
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
  name="CSS text-box"
  desc="Safari is first to drop text-box in CSS, which plenty of people are excited for as it takes care of aligning text in many cases without the use of fragile magic numbers. They say: Now you can declare which font metric you want the browser to consider the edge of the text box when calculating […]"
  url="https://blog.master.dev/css-text-box/"
  logo="https://blog.master.dev/favicon.ico"
  preview="https://blog.master.dev/wp-json/social-image-generator/v1/image/4884"/>

[<VPIcon icon="fa-brands fa-safari"/>Safari](https://webkit.org/blog/16301/webkit-features-in-safari-18-2/) is [<VPIcon icon="iconfont icon-caniuse"/>first](https://caniuse.com/mdn-css_properties_text-box) to drop `text-box` in CSS, which plenty of people are excited for as it takes care of aligning text in many cases without the use of fragile magic numbers. They say:

> Now you can declare which font metric you want the browser to consider the edge of the text box when calculating layout

Jason Bradberry has [**a wonderfully deep article**](/piccalil.li/why-im-excited-about-text-box-trim-as-a-designer.md) and showcases one of the big use cases (non jacked up button centering).

![](https://blog.master.dev/wp-content/uploads/2024/12/button-trim.avif)

Like [<VPIcon icon="fas fa-globe"/>Robin Rendle says](https://robinrendle.com/notes/text-box/):

::: info *From Robin Randle* (<VPIcon icon="fas fa-globe"/><code>robinrendle.com</code>)

> I’m always fighting the text-box when it comes to buttons in an interface and so hopefully this property fixes all that.

```component VPCard
{
  "title": "text-box",
  "desc": "Goodbye, magic numbers.",
  "link": "https://robinrendle.com/notes/text-box/",
  "logo": "https://robinrendle.com/images/favicons5/favicon.ico",
  "background": "rgba(17,17,19,0.2)"
}
```

:::

[**Adam Argyle says**](/nerdy.dev/notes/text-box-ftw.md):

::: info *From Adam Argyle* (<VPIcon icon="fas fa-globe"/><code>nerdy.dev</code>)

> This line of code is about to be in every single stylesheet.

```css
h1, p, button {
  text-box: trim-both cap alphabetic;
}
```

```component VPCard
{
  "title": "Text Box Ftw",
  "desc": "This line of code is about to be in every single stylesheet. h1 , p , button { text-box : trim-both cap alphabetic ; } Centering in CSS is about to get even finer grained. Try it demo 1 • demo 2 • demo 3",
  "link": "https://chanhi2000.github.io/bookshelf/nerdy.dev/notes/text-box-ftw.html",
  "logo": "https://nerdy.dev/favicon.svg",
  "background": "rgba(137,41,255,0.2)"
}
```

:::

```component VPCard
{
  "title": "Better Centering with CSS text-box",
  "desc": "Jake has a very nice, clear video about what text-box solves in CSS. It essentially makes even padding on an element (like a button) doable without magic numbers, and that will work across any font (sick). Temani made a tool to help pick the right values.",
  "link": "/blog.master.dev/better-centering-with-css-text-box.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

```component VPCard
{
  "title": "Callout UI with CSS Offset & Border",
  "desc": "We look at designing callout UI elements using CSS, incorporating leader lines and text boxes. It details setting up the HTML structure, utilizing CSS properties like offset-path and borders.",
  "link": "/blog.master.dev/callout-ui-with-css-offset-border.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

```component VPCard
{
  "title": "Expanding CSS Shadow Effects - Frontend Masters Blog",
  "desc": "Shadows don't have to be used for... shadows. Inset shadows can layer over backgrounds and because they are animatable, it's just another tool for drawing what we want to the page.",
  "link": "/blog.master.dev/expanding-css-shadow-effects.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "CSS text-box",
  "desc": "Safari is first to drop text-box in CSS, which plenty of people are excited for as it takes care of aligning text in many cases without the use of fragile magic numbers. They say: Now you can declare which font metric you want the browser to consider the edge of the text box when calculating […]",
  "link": "https://chanhi2000.github.io/bookshelf/blog.master.dev/css-text-box.html",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```
