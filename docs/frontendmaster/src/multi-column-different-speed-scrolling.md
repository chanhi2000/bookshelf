---
lang: en-US
title: "Multi-Column Different-Speed Scrolling"
description: "Article(s) > Multi-Column Different-Speed Scrolling"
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
      content: "Article(s) > Multi-Column Different-Speed Scrolling"
    - property: og:description
      content: "Multi-Column Different-Speed Scrolling"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/blog.master.dev/multi-column-different-speed-scrolling.html
prev: /programming/css/articles/README.md
date: 2026-11-03
isOriginal: false
author:
  - name: Chris Coyier
    url: https://blog.master.dev/author/chriscoyier/
cover: https://blog.master.dev/wp-json/social-image-generator/v1/image/11668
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
  name="Multi-Column Different-Speed Scrolling"
  desc="Scroll-Driven Animations can step in and make scrolling feel different even if you aren't actually interfering with the actual page scroll."
  url="https://blog.master.dev/multi-column-different-speed-scrolling/"
  logo="https://blog.master.dev/favicon.ico"
  preview="https://blog.master.dev/wp-json/social-image-generator/v1/image/11668"/>

I got this idea stuck in my head that if you’re scrolling through a “gallery”, it sorta doesn’t matter *how* the things scroll past you. It could scroll horizontally; things could scroll at different rates; it could scroll backward somehow — whatever. It doesn’t matter because you’re just *exploring*. Scrolling is just the mechanism for seeing new stuff. There should still be a scrollbar, so the affordance of “how much is there left” is still there, but otherwise fairly free rein?

---

## Different “Rates” of Scrolling

My first idea was to make two columns of photos scroll at different rates. The first column would scroll at the regular rate. The page moves down as you scroll, revealing new photos as it goes. The 2nd column moves *faster.*

We’re not going to mess with scrolling directly; it’s just going to be an illusion. The trick is to apply a directional `transform` that changes in value as we scroll.

### Two Columns

First we’ll need some columns to apply things to, so let’s set up a quick 2-column grid:

```css
.photo-gallery {
  display: grid;
  grid-template-columns: repeat(2, minmax(150px, 1fr));
  align-items: start;
  gap: 1.5rem;
}
```

Now we can set two columns in there:

```xml
<div class="photo-gallery">
  <div class="photo-column-left">
    <img ... />
    <img ... />
    ...
  </div>
  <div class="photo-column-right">
    <img ... />
    <img ... />
    ...
  </div>
</div>
```

We can always abort on the two-column layout at a breakpoint like:

```css
.photo-gallery {  
  ...

  @media (--small) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
}
```

::: note

Wait, is that a custom property as a media query!? Heck yeah. LightningCSS can process that down as “future CSS”. We set it with `@custom-media` like the [**cool future**](/blog.master.dev/useful-custom-media-presets.md):

```css
@custom-media --small (width <= 500px);
```

:::

### Scrolling The Right Extra Fast

As I mentioned, we’re going to scroll one of the columns (let’s make it the right one) at a different rate than the other (let’s make it faster). The trick is the directional transform we apply as we scroll, so we’re going to take advantage of Scroll-Driven Animations here, of the `scroll()` variety (we’ll play with `view()` style later). The `scroll()` variety of Scroll-Driven Animations is the more basic kind where we essentially get a number we can use to determine how far the element is currently scrolled.

```css
.photo-column-right {
  /* a little offset just for funzies */
  padding-top: 80px;

  @supports (animation-timeline: scroll()) {
    @media (not (--small)) {
      animation-name: drift-up;
      animation-timing-function: linear;
      animation-fill-mode: both;
      animation-timeline: scroll(root block); /* the whole page */
      animation-range: 0% 100%;
    }
  }
}
```

::: note

Note the `@supports` query there. Not all browsers support Scroll-Driven Animations. Which is fine anyway, this is just a bit of progressive-enhancement fun, not crucial functionality.

:::

Now we’ve got a `@keyframes` animation being called which we can define like this to make the magic happen:

```css
@keyframes drift-up {
  from {
    transform: translateY(12vh);
  }
  to {
    transform: translateY(-20vh);
  }
}
```

Those are a bit magic-numbery: just kinda arbitrary numbers that feel right for the situation. Depending on how much extra movement there is, you might consider a `prefers-reduced-motion` query as well.

### Bonus Zoomies

Just for poops and giggles, we can use a `view()` style Scroll-Driven Animation on each photo. So during any individual photo’s journey across the page, it’s zooming and moving a bit (but keeping its original shape.

```css
.photo {
  overflow: clip;

  & > img {
    display: block;
    width: 100%;
    height: auto;
    object-fit: cover;
  }

  @supports (animation-timeline: view()) {
    & > img {
      animation-name: image-drift;
      animation-timing-function: linear;
      animation-fill-mode: both;
      animation-timeline: view(block);
      animation-range: cover 0% cover 100%;
    }
  }
}
```

Now we have this `image-drift` keyframes animation; we can do whatever we want in.

```css
@keyframes image-drift {
  from {
    scale: 1.5;
    translate: 0 -60px;
  }
  to {
    scale: 1;
    translate: 0 0;
  }
}
```

::: info Demo

Which gives us this!

<CodePen
  link="https://codepen.io/editor/chriscoyier/pen/01a113d5-473b-752e-bb1f-072e40b8beb5"
  title="Gallery Scroller"
  :default-tab="['css','result']"
  :theme="dark"/>

:::

Feels satisfying to pull off exactly what I had in mind. And no JavaScript to boot.

Annnnd the photos can open up as a `popover` because why not, that’s yet another cool feature of the web platform these days.

---

## Reverse Scrolling

Another idea I wanted to see is if we could literally *reverse* the scrolling of the right columns instead of just making it scroll faster. Essentially, the photos would extend upward (but stay hidden) and then come down, even as the scroll direction is down. Kinda weird, but whatever.

::: note

Of course, as I write this and play with ideas, I notice [<VPIcon icon="fas fa-globe"/>Codrops did something just like it](https://tympanus.net/Development/ColumnScroll/) 5 years ago. Whattyagonnado? Theirs is JavaScript-based though, so this is a different breed.

:::

### Approach

The basic core is the same, we animate a `translateY` property on the column as the page scrolls. But just to get it feeling right, it’s a little more tricky. Like we wanna pull up that right column, but not so far that you can’t see any photos to begin with, so it’s pulled up only as far as it needs to be so that the “last” image is touching the bottom at any height viewport, then animated from there.

The whole column then gets sticky positioning to make sure it scrolls evenly even with the arbitrary header above it. That then kinda screws with the `view()` animations, so the “image drifting” is restored by using the scroll position and calculating each images scale and transforms individually. It’s *way* more finicky, but it was fun to do.

::: info Demo

<CodePen
  link="https://codepen.io/editor/chriscoyier/pen/01a19f62-466c-70a1-b176-9cc4feb639a5"
  title="Reverse Gallery Scroller"
  :default-tab="['css','result']"
  :theme="dark"/>

:::

---

## Other Fun Ones!

I just randomly saw on CodePen a couple of other photo gallery implementations with scrolling that are much fancier still!

<CodePen
  link="https://codepen.io/editor/ol-ivier/pen/01a19315-fc4e-720c-80d2-124d486e525d"
  title="Stacked Card Scroll Effect"
  :default-tab="['css','result']"
  :theme="dark"/>

<CodePen
  link="https://codepen.io/editor/cbolson/pen/01a187ae-e212-756d-8f6c-a76c594987bf"
  title="Scroll-Driven Photo Gallery #CSSonly"
  :default-tab="['css','result']"
  :theme="dark"/>

[![](https://i0.wp.com/blog.master.dev/wp-content/uploads/2024/03/snap-thumb.jpg?fit=1000%2C500&quality=89&ssl=1&resize=350%2C200)](https://blog.master.dev/chill-scroll-snapping-article-headers/ "Chill Scroll Snapping: Article Headers")

#### [Chill Scroll Snapping: Article Headers](https://blog.master.dev/chill-scroll-snapping-article-headers/ "Chill Scroll Snapping: Article Headers")

CSS has a feature called scroll snapping. A lot of the demos and examples, rightfully so, focus around things that benefit highly from it. For instance, an image slider, carousel, or grid of things that just beg to be aligned after scrolling. But you don't have to be in such…

```component VPCard
{
  "title": "Virtual Scroll-Driven 3D Scenes",
  "desc": "You can capture scrolling events and do your own work with the information in them. It can do cool things, but you've got work to do.    ",
  "link": "/blog.master.dev/virtual-scroll-driven-3d-scenes.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

```component VPCard
{
  "title": "Scroll-Driven & Fixed",
  "desc": "It's quite fun to have an element react to another element scrolling in an unexpected way! ",
  "link": "/blog.master.dev/scroll-driven-fixed.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "Multi-Column Different-Speed Scrolling",
  "desc": "Scroll-Driven Animations can step in and make scrolling feel different even if you aren't actually interfering with the actual page scroll.",
  "link": "https://chanhi2000.github.io/bookshelf/blog.master.dev/multi-column-different-speed-scrolling.html",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```
