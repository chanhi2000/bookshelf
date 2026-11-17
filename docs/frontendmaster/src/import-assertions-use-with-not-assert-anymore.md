---
lang: en-US
title: "Import Assertions use “with” not “assert” anymore."
description: "Article(s) > Import Assertions use “with” not “assert” anymore."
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
      content: "Article(s) > Import Assertions use “with” not “assert” anymore."
    - property: og:description
      content: "Import Assertions use “with” not “assert” anymore."
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/blog.master.dev/import-assertions-use-with-not-assert-anymore.html
prev: /programming/css/articles/README.md
date: 2025-06-19
isOriginal: false
author:
  - name: Chris Coyier
    url: https://blog.master.dev/author/chriscoyier/
cover: https://blog.master.dev/wp-json/social-image-generator/v1/image/6282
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
  name="Import Assertions use “with” not “assert” anymore."
  desc="I was trying to play with CSS Module Scripts the other day, which are a way to import CSS as a constructable stylesheet using the ESModules syntax. They are Chrome-only so not really something we can generally use (unless you’re building an Electron app or something), but I really like the idea of being able […]"
  url="https://blog.master.dev/import-assertions-use-with-not-assert-anymore/"
  logo="https://blog.master.dev/favicon.ico"
  preview="https://blog.master.dev/wp-json/social-image-generator/v1/image/6282"/>

I was trying to play with [<VPIcon icon="fa-brands fa-firefox"/>CSS Module Scripts](https://web.dev/articles/css-module-scripts) the other day, which are a way to import CSS as a [<VPIcon icon="fa-brands fa-firefox"/>constructable stylesheet](https://developer.mozilla.org/en-US/docs/Web/API/CSSStyleSheet/CSSStyleSheet) using the ESModules syntax. They are Chrome-only so not really something we can generally use (unless you’re building an Electron app or something), but I really like the idea of being able to load a stylesheet for a web component in a separate file cleanly. Anyway, there is lots of information out there that shows and old syntax that doesn’t work anymore, and little information that the syntax has changed to use the `with` keyword.

```js
// NOPE, old
import sheet from './styles.css' assert { type: 'css' };

// YEP, they changed it
import sheet from './styles.css' with { type: 'css' };
```

So they are called “import attributes” now also, best I can tell. I imagine it applies to the JSON version as well. Hope this saves someone some grief.

```component VPCard
{
  "title": "Firefox Goes CSS Modules",
  "desc": "Firefox 147 just came out, and the flagship developer feature is clearly anchor positioning support, bringing that ”to the baseline” as we're supposed to say these days. That rules, but I'm also very hyped about CSS module scripts. Remember, they are a way of importing a stylesheet in JavaScript, that is, the only decent way…",
  "link": "/blog.master.dev/firefox-goes-css-modules.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

```component VPCard
{
  "title": "A Nice Vanilla App Archicture Using Web Components and CSS Module Scripts",
  "desc": "CSS module scripts help keep the dream of co-locating files that all relate to a component, without needing a bundler. ",
  "link": "/blog.master.dev/architecture-through-component-colocation.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

```component VPCard
{
  "title": "Fine, I'll Use a Super Basic CSS Processing Setup.",
  "desc": "If you need a mini build process just for your CSS, Lightning CSS is a pretty good modern choice. That, plus a file watcher and live reloader offers pretty good DX.",
  "link": "/blog.master.dev/fine-ill-use-a-super-basic-css-processing-setup.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "Import Assertions use “with” not “assert” anymore.",
  "desc": "I was trying to play with CSS Module Scripts the other day, which are a way to import CSS as a constructable stylesheet using the ESModules syntax. They are Chrome-only so not really something we can generally use (unless you’re building an Electron app or something), but I really like the idea of being able […]",
  "link": "https://chanhi2000.github.io/bookshelf/blog.master.dev/import-assertions-use-with-not-assert-anymore.html",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```
