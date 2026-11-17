---
lang: en-US
title: "An Angled Tag, Five Ways"
description: "Article(s) > An Angled Tag, Five Ways"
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
      content: "Article(s) > An Angled Tag, Five Ways"
    - property: og:description
      content: "An Angled Tag, Five Ways"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/blog.master.dev/an-angled-tag-five-ways.html
prev: /programming/css/articles/README.md
date: 2026-12-05
isOriginal: false
author:
  - name: Chris Coyier
    url: https://blog.master.dev/author/chriscoyier/
cover: https://blog.master.dev/wp-json/social-image-generator/v1/image/12206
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
  name="An Angled Tag, Five Ways"
  desc="It's a simple-looking shape, but it's got it's complications. There are also lots of ways to pull it off on the web, each with positives and negatives. The best is probably `border-shape`."
  url="https://blog.master.dev/an-angled-tag-five-ways/"
  logo="https://blog.master.dev/favicon.ico"
  preview="https://blog.master.dev/wp-json/social-image-generator/v1/image/12206"/>

You need to make this shape:

![Solid red parallelogram with rounded corners on a white background](https://i0.wp.com/blog.master.dev/wp-content/uploads/2026/12/Screenshot-2026-12-05-at-8.16.49-AM.png?resize=1024%2C370&quality=80&ssl=1)

Let us count the ways.

---

## Using SVG

Inline SVG can certainly do it. No browser support concerns here. Here’s inline `<svg>`, but it could be an `<img>` or `background-image` pointing to an `.svg` file.

<CodePen
  link="https://codepen.io/editor/chriscoyier/pen/01a2473e-caaa-7655-b2e7-60e1b70100b6"
  title="Angled Tag with SVG"
  :default-tab="['css','result']"
  :theme="dark"/>

If you’re aiming to use it as a button or something, with content inside it, the inline SVG is a bit cumbersome to work with. You could use `<text>` inside it or something, but honestly you don’t see that very often, as it has unusual limitations, like it can’t wrap. But if this is more of a design element like an icon or part of a logo, it’s pretty nice, as you have as much design control you have with anything else, and extra stuff like SVG filters available.

---

## Using SVG

Now that we have the SVG file, we could make it a file, and then use that file as a mask.

<CodePen
  link="https://codepen.io/editor/chriscoyier/pen/01a24753-111c-7e0f-8785-556826760825"
  title="Angled Tag with SVG"
  :default-tab="['css','result']"
  :theme="dark"/>

Making is a fine approach usually; it looks sharp, scales well, and is well-supported. It just comes with some downsides worth thinking about, like how content that might actually render in the masked area will be, well, masked.

<CodePen
  link="https://codepen.io/editor/chriscoyier/pen/01a24771-feb3-7020-9a29-4b46f3239310"
  title="Angled Tag with SVG"
  :default-tab="['css','result']"
  :theme="dark"/>

You’d have to account for that space with some padding or whatnot.

But beyond that, anything *else* that renders outside the element is *also masked*. No outlines, box-shadows, etc. They will all be masked. The button above uses both and you can’t see them.

It’s worth pointing out that while we’re masking here, we do already have the `.svg` file that we could use as a `background-image` which would remove these masking restrictions, but it would just be “fake” in that any borders, outlines, shadows, etc wouldn’t actually follow the background shape.

---

## Using `clip-path`

What makes this shape kind of hard is the curved corners. Otherwise we could use `clip-path: polygon()` with just four points, and it would be pretty chill. We could still use that with so many points that you can’t tell that it isn’t truly curved, but that’s janky.

Fortunately, we have `clip-path: shape()` now and `shape()` is capable of curves. It’s pretty cool.

<CodePen
  link="https://codepen.io/editor/chriscoyier/pen/01a2470c-f545-723d-8cfb-ca952776a91b"
  title="Angled Tag with clip-path: shape();"
  :default-tab="['css','result']"
  :theme="dark"/>

```css
.tag {
  clip-path: shape(
    from 9% 10%,
    curve to 13% 0% with 10% 0%,    /* top-left */
    line to 93% 0%,
    curve to 98% 20% with 100% 0%,  /* top-right */
    line to 91% 90%,
    curve to 87% 100% with 90% 100%, /* bottom-right */
    line to 7% 100%,
    curve to 2% 80% with 0% 100%,   /* bottom-left */
    close
  );
}
```

There is a fallback in the demo above for an angled tag with no curved corners just for funzies, but support is pretty good.

```css
.tag { /* fallback */ }
@supports (clip-path: shape(from 0 0, line to 1px 1px)) {
  .tag { /* progressive enhancement */ } 
}
```

This `clip-path()` approach has the same limitations as the `mask` stuff above. Once you’re clipping, you lose *anything* outside the clipped path, like borders, outlines, shadows, positioned pseudo elements, etc. Not ideal really.

---

## Using `border-shape`

I’d say `border-shape` is a bit of an upgrade from `clip-path`. It still clips the content *inside*, but it *doesn’t clip the stuff outside.* This removes a significant limitation from clipping or masking.

Here’s an example of using `border-shape`, which has [<VPIcon icon="iconfont icon-caniuse"/>less browser support](https://caniuse.com/wf-border-shape), but the path is kept in a custom property so we can make a `clip-path` fallback from the same function value.

<CodePen
  link="https://codepen.io/editor/chriscoyier/pen/01a24742-a8b4-76a4-afa4-46f78274be11"
  title="Angled Tag with border-shape"
  :default-tab="['css','result']"
  :theme="dark"/>

In a supporting browser, it means we can render stuff outside of the shape we’re drawing with no problem!

<CodePen
  link="https://codepen.io/editor/chriscoyier/pen/01a24827-6d66-7257-91cb-2d35139e3f9fs"
  title="Angled Tag with border-shape"
  :default-tab="['css','result']"
  :theme="dark"/>

![Firefox on the top, a non-supporting browser with a clip-path fallback, and Chrome below where border-shape is doing it’s thing.](https://i0.wp.com/blog.master.dev/wp-content/uploads/2026/12/Screenshot-2026-12-05-at-1.46.24-PM.png?resize=759%2C1024&quality=80&ssl=1)

---

## Using `skewX`

This is the one my brain thought of first. We start with a regular rounded rectangle, then just skew it up!

```css
.tag {
  --skew: 19deg;
  aspect-ratio: 3;
  border-radius: 14px;
  transform: skewX(calc(var(--skew) * -1));
}
.tag-content {
  /* Skew back the other way so the content stands upright. */
  transform: skewX(var(--skew));
}
```

We skew the “inside” the opposite amount so it doesn’t look skewed. Classic trick.

<CodePen
  user="https://codepen.io/editor/chriscoyier/pen/01a2475c-175f-7f6d-9152-d2c3e0b0aa34"
  title="Angled Tag with skewX"
  :default-tab="['css','result']"
  :theme="dark"/>

This is actually what started it all, because I was trying to replicate this “tag” design for “Audio Fidelity” on these old-school record covers.

![Vintage album cover showing a couple relaxing on a sofa beside a candelabra, with text describing intimate and lush music by the Vardi sextette.](https://i0.wp.com/blog.master.dev/wp-content/uploads/2026/12/Screenshot-2026-12-05-at-2.07.42-PM.png?resize=447%2C1024&quality=80&ssl=1)

I was honestly just screwing around. I don’t know what those tags mean or even really what they say, I just thought it was a interesting challenge to try to do in multiple ways.

<CodePen
  user="https://codepen.io/editor/chriscoyier/pen/01a09d95-c400-7e8d-a6f0-98bb6190c727"
  title="Angled Tag"
  :default-tab="['css','result']"
  :theme="dark"/>

```component VPCard
{
  "title": "Background Patterns with CSS `corner-radius`",
  "desc": "You might need to know this someday: you can style a div, put the div into SVG, then put the SVG in to CSS and use it as a repeating background.",
  "link": "/blog.master.dev/background-patterns-with-css-corner-radius.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

```component VPCard
{
  "title": "SVG to shape()",
  "desc": "We’ve been trying to make the point around here that the new shape() in CSS is awesome. It’s the powerful <path> in SVG ported to CSS so it can use actual units. It’s probably how path() should have ported to begin with, but c’est la vie. I’ll make the point in this demo. Resize those […]",
  "link": "/blog.master.dev/svg-to-shape.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

```component VPCard
{
  "title": "shape(): A New Powerful Drawing Syntax in CSS",
  "desc": "Don't underestimate `shape()` — it's the CSS version of SVG  that we absolutely needed.",
  "link": "/blog.master.dev/shape-a-new-powerful-drawing-syntax-in-css.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "An Angled Tag, Five Ways",
  "desc": "It's a simple-looking shape, but it's got it's complications. There are also lots of ways to pull it off on the web, each with positives and negatives. The best is probably `border-shape`.",
  "link": "https://chanhi2000.github.io/bookshelf/blog.master.dev/an-angled-tag-five-ways.html",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```
