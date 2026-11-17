---
lang: en-US
title: "Fine, I'll Use a Super Basic CSS Processing Setup."
description: "Article(s) > Fine, I'll Use a Super Basic CSS Processing Setup."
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
      content: "Article(s) > Fine, I'll Use a Super Basic CSS Processing Setup."
    - property: og:description
      content: "Fine, I'll Use a Super Basic CSS Processing Setup."
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/blog.master.dev/fine-ill-use-a-super-basic-css-processing-setup.html
prev: /programming/css/articles/README.md
date: 2023-12-06
isOriginal: false
author:
  - name: Chris Coyier
    url: https://blog.master.dev/author/chriscoyier/
cover: https://blog.master.dev/wp-json/social-image-generator/v1/image/126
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
  name="Fine, I'll Use a Super Basic CSS Processing Setup."
  desc="If you need a mini build process just for your CSS, Lightning CSS is a pretty good modern choice. That, plus a file watcher and live reloader offers pretty good DX."
  url="https://blog.master.dev/fine-ill-use-a-super-basic-css-processing-setup/"
  logo="https://blog.master.dev/favicon.ico"
  preview="https://blog.master.dev/wp-json/social-image-generator/v1/image/126"/>

::: note

If you’d like, you can [jump straight to the setup](#lets-wire-up-a-modern-css-processing-setup), but I’d like to lay down my thinking first. Here goes.

:::

These days I *try* to use just CSS. You don’t need a CSS processor these days like you used to, thanks to native CSS getting *so much* better over the years.

I used to reach for [<VPIcon icon="fa-brands fa-sass"/>Sass](https://sass-lang.com/) like seconds on Thanksgiving. *Of course* I’m going for it. There was so much value there! Nesting, loops, mixins, includes, variables, math, just a cornucopia of value. Most of that stuff is in CSS now, and *better.*

Except includes. *Dammit*.

Good ones, anyway. Native CSS has `@import` which is technically an include. I suppose it predates ESM imports by gotta be somewhere near 2 decades. But all it does is trigger another HTTP Request for another stylesheet. It doesn’t concatenate them together which is generally what you want with CSS. *Bundle*, as it were.

So Sass made `@import` do bundling. That was a weird call, actually, since it trampled over a native CSS feature in a way that Sass was usually very good about *not* doing.

And I’d usually lump on [<VPIcon icon="fas fa-globe"/>PostCSS](https://postcss.org/) too, mostly because [Autoprefixer (<VPIcon icon="iconfont icon-github"/>`postcss/autoprefixer`)](https://github.com/postcss/autoprefixer) had a real hay day of usefulness. These days, there is only precious few things left that even need it anymore (looking at you, `mask`).

So, between Sass and PostCSS (and probably a specialized minifier), that was getting to be a rather complex CSS processing pipeline. Plus, you’d always have to figure out how to wire it up with whatever other site-building dance you were doing. Maybe you had your own favorites. I know there are Less and Stylus people out there, not to mention a soup of potential PostCSS plugins, specialty tools like CSS modules, and the rest of the iceberg of CSS-in-JS machines.

That fatigued me, and so again: these days I *try* to use just CSS.

But there are still growing pains as a single CSS file gets bigger. The length of the file can get annoying. The odd CSS property or value that still needs prefixing. The desire to use some new CSS feature that would be easier with a sprinkle of processing.

SO FINE:

---

## Let’s wire up a modern CSS processing setup.

![](https://i0.wp.com/rc.blog.master.dev/wp-content/uploads/2023/11/lightningcss-logo.jpg?resize=400%2C400&quality=89)

We’re going to use [<VPIcon icon="fas fa-globe"/>Lightning CSS](https://lightningcss.dev/). It has one job: processing CSS. But offers a compelling set of features:

1. Bundling
2. Syntax Lowering
3. Vendor prefixing
4. Minification

I’ll get to the details of those as we go.

First, let’s get it installed. Here’s both the core and the CLI because that’s where we want to use it:

```sh
npm i lightningcss lightningcss-cli --save-dev
```

Lightning CSS is from the Parcel project, but here we’re not using it via Parcel, we’re using it directly. It’s now ready to be called at the command line.

Say we have a <VPIcon icon="fa-brands fa-css3-alt"/>`style.css` file and we’re going to process it into a <VPIcon icon="fa-brands fa-css3-alt"/>`style-min.css` file:

```sh
lightningcss --bundle --targets '>= 0.25%' --minifystyle.css -o style-min.css
```

Sweet, done.

Notice we’re specifically asking for the features we want via flags.

### We’re going to want a file watcher.

![](https://i0.wp.com/assets.codepen.io/3/lighting-working.gif?ssl=1)

We could make this script easier to run by putting it in our `package.json` like:

```json title="package.json"
{
  // ...
  "scripts": {
    // ...
    "process": "lightningcss --bundle --targets '>= 0.25%' --minifystyle.css -o style-min.css"
  },
}
```

But that’s no fun.

Now every time we write some CSS we have to come back to the command line, run `npm run process` and then head over to the browser and refresh it to see the changes? We’ve made the choice opt-in to some extra technology here, so let’s get the DX right.

Let’s use [<VPIcon icon="iconfont icon-github"/>`gajus/turbowatch`](https://github.com/gajus/turbowatch) to:

1. Watch our CSS file(s)
2. Run the command to process the CSS when the files change

I’m no Turbowatch expert but I found it straightforward to set up.

```sh
npm i turbowatch --save-dev
```

Let’s make our npm script run Turbowatch instead:

```json title="package.json"
{
  // ...
  "scripts": {
    // ...
    "dev": "turbowatch ./turbowatch.ts"
  },
}
```

So we’ll need that `turbowatch.ts` file. Fortunately, it’s straightforward:

```ts title="turbowatch.ts"
import { defineConfig } from "turbowatch";

export default defineConfig({
  project: __dirname,
  triggers: [
    {
      expression: ["match", "*.css", "basename"],
      name: "build",
      onChange: async ({ spawn }) => {
        await spawn`lightningcss --minify --bundle style.css -o style-min.css`;
      },
    },
  ],
});
```

Match files that end in `*.css`, when they change, run the command.

Cool.

---

## Let’s add a live reloader.

Fair warning, this is extremely old school and definitely not the only option, but I like how easy it is: [<VPIcon icon="fas fa-globe"/>Live.js](https://livejs.com/).

It’s a script you link up and it monitors the resources on the page and refreshes when they change. So now…

1. We update our CSS file
2. Turbowatcher sees the changes
3. Lightning CSS runs and makes a new CSS file
4. Live.js sees the change and refreshes the page

That’s the complete DX we’re after here.

Case closed. Lightweight CSS build process complete.

---

## About those Lighting CSS features

### Bundling

Like Sass, it’s slightly weird that the concatenation/bundling feature uses `@import`, which is the native CSS syntax. I sort of don’t blame them as otherwise Lightning CSS doesn’t invent any CSS syntax, which is a pretty special line to cross, and would probably mean they’d have to stop using `.css` and use `.lightning` instead or something.

I say that, but the [<VPIcon icon="fas fa-globe"/>conditional syntax](https://lightningcss.dev/bundling.html#conditional-imports) for imports actually *is* an invented syntax. Strange. Probably would have went with `@bundle` or something then, so that the native `@import` behavior would be preserved. As it is, if you try to use the bundling feature and, say try to use [<VPIcon icon="fas fa-globe"/>Open Props](https://open-props.style/) via `@import "https://unpkg.com/open-props";` or the like, it will error.

I still think bundling is a crucial feature here and probably wouldn’t use Lightning CSS at all if it didn’t have it.

I can do:

```sh title="project structure"
/project/
  /css/
    footer.css
    header.css
    layout.css
    reset.css
  style.css
```

And <VPIcon icon="fa-brands fa-css3-alt"/>`style.css` can bundle those all together during processing as long as they are referenced:

```css title="style.css"
@import "footer.css";
@import "header.css";
@import "layout.css";
@import "reset.css";
```

The order is preserved.

### Syntax Lowering

Lightning CSS makes the choices on what CSS to process down to code that older browsers understand based on what browsers you actually want to support, ala [<VPIcon icon="fas fa-globe"/>Browserslist](https://browserslist.dev/?q=bGFzdCAyIHZlcnNpb25z).

Say I want to take advantage of the OKLCH color model (and I do!). I could write…

```css title="style.css"
html {
  --color-dark-purple: oklch(15.96% 0.079 316);
  --color-bright-purple: oklch(45.08% 0.24 308);
  --color-light-purple: #dabbe0;
}
```

And, as I write, with Browserslist set to `defaults`, the output will be:

```css title="style.css"
html {
  --color-dark-purple: #190023;
  --color-bright-purple: #7900b5;
  --color-light-purple: #dabbe0;
}

@supports (color: lab(0% 0 0)) {
  html {
    --color-dark-purple: lab(2.88618% 14.7006 -16.436);
    --color-bright-purple: lab(31.5834% 65.0634 -67.2974);
  }
}
```

Notice the HEX color was left alone, and the OKLCH values were set into `lab()` instead. I’m not even 100% sure why, but it must be that I’ll get the best cross-browser support of that. That’s nice to not have to think intensely about.

It’s not just colors, it’s lots of features of “modern CSS”. Take, for instance, CSS nesting. I can now write:

```css title="style.css"
div {
  div {
    border-block-start: 1px solid red;
  }
}
```

We’re close, but not all browsers are supporting native nesting yet. And some browsers right now will choke on that nested selector not “starting with a symbol”. So Lightning CSS will process that to:

```css title="style.css"
div div {
  border-block-start: 1px solid red;
}
```

That’s supported everywhere, so fine with me! But notice it left the logical property alone. The browsers you get from the `default` setting all support that, so it’s left alone.

#### Vendor Prefixing

There isn’t terribly much to be said here, but it does what it says on the box.

```css title="style.css"
.mask {
  mask: url(mask.png);
}
```

Turns into:

```css title="style.css"
.mask {
  -webkit-mask: url("mask.png");
  mask: url("mask.png");
}
```

### Minification

This is a great feature of Lightning CSS, because it saves us from needing a separate tool for this. Plus, they say it’s the best tool on the market for squeezing the size of that CSS down, so *bonus*. Sass always had a “compressed” option for output, but nobody trusted it to *truly* minify CSS. Lightning CSS will do the job nicely.

![](https://i0.wp.com/blog.master.dev/wp-content/uploads/2023/12/comparison.png?resize=978%2C344&quality=80&ssl=1)

### CSS Modules

I figured I’d point out that Lightning CSS can do CSS Modules. I’m a fan of CSS Modules, the way it does scoped styles is very useful, but generally only in the context of React where I’m in a position to `import` the styles and apply the proper `className`. For a very simple CSS processing like this, which doesn’t involve the HTML or templates in any way, we don’t need CSS modules.

---

## Example Project

Wanna see all this functional on a project so you can copy the bits you need like we all do every day? Heck yes, you do:

::: tip Example Project on GitHub

<SiteInfo
  name="chriscoyier/simple-lightning-css-setup"
  desc="Example of minimal usage of Lightning CSS"
  url="https://github.com/chriscoyier/simple-lightning-css-setup/"
  logo="https://github.githubassets.com/favicons/favicon-dark.svg"
  preview="https://opengraph.githubassets.com/1/chriscoyier/simple-lightning-css-setup"/>

:::

```component VPCard
{
  "title": "PostCSS Alternative",
  "desc": "After I wrote up my Basic CSS Processing Setup that used Lightning CSS, Michael Bishop responded saying he uses PostCSS for essentially the same thing, with a forked repo demonstrating. I think Michael has a good point that PostCSS has a built-in watcher which simplifies the setup nicely. And postcss-preset-env is very similar in spirit, […]",
  "link": "h/blog.master.dev/postcss-alternative.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

[![](https://i0.wp.com/blog.master.dev/wp-content/uploads/2024/11/stateofcss2024.png?fit=1200%2C741&quality=80&ssl=1&resize=350%2C200)](https://blog.master.dev/state-of-css-2024-results/ "State of CSS 2024 Results")

#### [State of CSS 2024 Results](https://blog.master.dev/state-of-css-2024-results/ "State of CSS 2024 Results")

Sacha Greif introducing the State of CSS 2024 results: Let me make a prediction: we'll look back at 2024 as the turning point between “CSS Classic” and “New CSS”. That feels intuitively true to me, except we won't use those names. Check out work done on CSS Levels which define…

```component VPCard
{
  "title": "Style Queries are Almost Like Mixins (But Mixins Would Be Better)",
  "desc": "Having a named block of styles to apply in CSS can be useful, and newfangled Style Queries are pretty close to that. We look at one use case here, how Sass did mixins better, and hope for a native solution. ",
  "link": "/blog.master.dev/css-does-need-mixins.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "Fine, I'll Use a Super Basic CSS Processing Setup.",
  "desc": "If you need a mini build process just for your CSS, Lightning CSS is a pretty good modern choice. That, plus a file watcher and live reloader offers pretty good DX.",
  "link": "https://chanhi2000.github.io/bookshelf/blog.master.dev/fine-ill-use-a-super-basic-css-processing-setup.html",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```
