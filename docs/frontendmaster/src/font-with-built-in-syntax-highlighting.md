---
lang: en-US
title: "Font with Built-In Syntax Highlighting"
description: "Article(s) > Font with Built-In Syntax Highlighting"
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
      content: "Article(s) > Font with Built-In Syntax Highlighting"
    - property: og:description
      content: "Font with Built-In Syntax Highlighting"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/blog.master.dev/font-with-built-in-syntax-highlighting.html
prev: /programming/css/articles/README.md
date: 2024-08-20
isOriginal: false
author:
  - name: Chris Coyier
    url: https://blog.master.dev/author/chriscoyier/
cover: https://blog.master.dev/wp-json/social-image-generator/v1/image/3564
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
  name="Font with Built-In Syntax Highlighting"
  desc="Syntax highlighting code on the web happens like coloring any other text on the web happens. You wrap the bits of text you want colored uniquely in some element, probably a meaningless <span>, then select that in CSS and apply a color. Ideally, the span-wrapping happens server-side so client-side JavaScript isn’t tied up doing something […]"
  url="https://blog.master.dev/font-with-built-in-syntax-highlighting/"
  logo="https://blog.master.dev/favicon.ico"
  preview="https://blog.master.dev/wp-json/social-image-generator/v1/image/3564"/>

Syntax highlighting code on the web happens like coloring any other text on the web happens. You wrap the bits of text you want colored uniquely in some element, probably a meaningless `<span>`, then select that in CSS and apply a color. Ideally, the span-wrapping happens server-side so client-side JavaScript isn’t tied up doing something so rote, but many of the libraries that help with it are client-side.

What if… you didn’t need to do span-wrapping at all?! [<VPIcon icon="fas fa-globe"/>That’s what Heikki Lotvonen has cooked up.](https://blog.glyphdrawing.club/font-with-built-in-syntax-highlighting/) The colorization happens *at the font level*, that is, via [<VPIcon icon="fas fa-globe"/>“color fonts”](https://colorfonts.wtf/), the OpenType feature, and “contextual alternates”. This is loaded with advantages. No client-side JavaScript needed, no extra DOM weight, and no exotic processing of any kind. It works just about like using any other custom font. It’s almost certainly faster than whatever you’re doing now!

Adam [made a demo (<VPIcon icon="fa-brands fa-codepen"/>`argyleink`)](https://codepen.io/argyleink/pen/GRbyNNv) that showcases how CSS can override the colors used, making theming and color modes doable.

<CodePen
  user="anon"
  slug-hash="GRbyNNv"
  title="Syntax highlighting with a Colr Font"
  :default-tab="['css','result']"
  :theme="dark"/>

```component VPCard
{
  "title": "Syntax Highlighting with no spans?!",
  "desc": "When I think of showing off syntax highlighted code on the web, I think of code that takes in a string of code, finds relevant substrings (tokens) with elaborate RegExes, then wraps them in <span>s with classes to that color can be applied to those classes. This is quite literally how it works. The really […]",
  "link": "/blog.master.dev/syntax-highlighting-with-no-spans.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

```component VPCard
{
  "title": "MicroLighter",
  "desc": "A brand new 2 KB client-side syntax highlighter from Dave. Includes a web component for very easy usage. Maybe these web components have legs, eh? The most interesting part about it is that it doesn’t touch the DOM. It uses the Highlight API to colorize text and TextMate grammars (the same as in VS Code) […]",
  "link": "/blog.master.dev/microlighter.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

```component VPCard
{
  "title": "Using the Custom Highlight API",
  "desc": "You can get your hands on ranges of text in JavaScript, then apply a named ",
  "link": "/blog.master.dev/using-the-custom-highlight-api.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "Font with Built-In Syntax Highlighting",
  "desc": "Syntax highlighting code on the web happens like coloring any other text on the web happens. You wrap the bits of text you want colored uniquely in some element, probably a meaningless <span>, then select that in CSS and apply a color. Ideally, the span-wrapping happens server-side so client-side JavaScript isn’t tied up doing something […]",
  "link": "https://chanhi2000.github.io/bookshelf/blog.master.dev/font-with-built-in-syntax-highlighting.html",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```
