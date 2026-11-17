---
lang: en-US
title: "Syntax Highlighting with no spans?!"
description: "Article(s) > Syntax Highlighting with no spans?!"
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
      content: "Article(s) > Syntax Highlighting with no spans?!"
    - property: og:description
      content: "Syntax Highlighting with no spans?!"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/blog.master.dev/syntax-highlighting-with-no-spans.html
prev: /programming/css/articles/README.md
date: 2024-02-21
isOriginal: false
author:
  - name: Chris Coyier
    url: https://blog.master.dev/author/chriscoyier/
cover: https://blog.master.dev/wp-json/social-image-generator/v1/image/950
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
  name="Syntax Highlighting with no spans?!"
  desc="When I think of showing off syntax highlighted code on the web, I think of code that takes in a string of code, finds relevant substrings (tokens) with elaborate RegExes, then wraps them in <span>s with classes to that color can be applied to those classes. This is quite literally how it works. The really […]"
  url="https://blog.master.dev/syntax-highlighting-with-no-spans/"
  logo="https://blog.master.dev/favicon.ico"
  preview="https://blog.master.dev/wp-json/social-image-generator/v1/image/950"/>

When I think of showing off syntax highlighted code on the web, I think of code that takes in a string of code, finds relevant substrings (tokens) with elaborate RegExes, then wraps them in `<span>`s with classes to that color can be applied to those classes. This is quite literally how it works. The really nice syntax highlighter [Prism has all sorts of RegExes (<VPIcon icon="iconfont icon-github"/>`PrismJS/prism`)](https://github.com/PrismJS/prism/blob/master/prism.js#L1463-L1530) to find the right stuff. I think if you poked around other syntax highlighting tools for the web you’d find largely the same approach.

BUT THERE IS ANOTHER WAY. [Bramus digs into it nicely here.](https://bram.us/2024/02/18/custom-highlight-api-for-syntax-highlighting/)
<!-- TODO: /bram.us/custom-highlight-api-for-syntax-highlighting.md -->

Brass tacks, there is a `Highlight()` API in JavaScript, where you can set a `Range()` on text, then give it a name. Then in CSS, you can select that highlight with `::highlight(name)` and colorize it. This is useful for simple use cases like building [on-page search (<VPIcon icon="fa-brands fa-codepen"/>`jensimmons`)](https://codepen.io/jensimmons/pen/vYbvrjq) yourself, but is everything you need for even something as elaborate as syntax highlighting.

<CodePen
  user="anon"
  slug-hash="VwRqGVo"
  title="Syntax highlighting code blocks with Prism and the Custom Highlight API"
  :default-tab="['css','result']"
  :theme="dark"/>

I would have guessed this would be a real boon for performance, with so much less HTML required and really no DOM manipulation at all. But as Bramus points out, the performance actually have some problems. Would be nice to see some actual benchmarks. There are variety of other downsides too, like being quite limited in styling (like `::selection`) and not having pointer events to do things like hover styles or positioned popups.

To me it seems like the biggest downside is that you could never do this server-side, which is almost certainly a performance win, whereas you *can* do the make-a-bunch-of-spans style highlighting server-side.

```component VPCard
{
  "title": "Font with Built-In Syntax Highlighting",
  "desc": "Syntax highlighting code on the web happens like coloring any other text on the web happens. You wrap the bits of text you want colored uniquely in some element, probably a meaningless <span>, then select that in CSS and apply a color. Ideally, the span-wrapping happens server-side so client-side JavaScript isn’t tied up doing something […]",
  "link": "/blog.master.dev/font-with-built-in-syntax-highlighting.md",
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
  "title": "Everyone is getting syntax highlighting wrong",
  "desc": "Nikita Prokopov in I am sorry, but everyone is getting syntax highlighting wrong: … if everything is highlighted, nothing stands out. Your eye adapts and considers it a new norm: everything is bright and shiny, and instead of getting separated, it all blends together. I think there are some strong points made here. But 😬 […]",
  "link": "/blog.master.dev/everyone-is-getting-syntax-highlighting-wrong.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "Syntax Highlighting with no spans?!",
  "desc": "When I think of showing off syntax highlighted code on the web, I think of code that takes in a string of code, finds relevant substrings (tokens) with elaborate RegExes, then wraps them in <span>s with classes to that color can be applied to those classes. This is quite literally how it works. The really […]",
  "link": "https://chanhi2000.github.io/bookshelf/blog.master.dev/syntax-highlighting-with-no-spans.html",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```
