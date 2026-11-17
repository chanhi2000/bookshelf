---
lang: en-US
title: "Highlight Text When a User Scrolls Down to That Piece of Text"
description: "Article(s) > Highlight Text When a User Scrolls Down to That Piece of Text"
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
      content: "Article(s) > Highlight Text When a User Scrolls Down to That Piece of Text"
    - property: og:description
      content: "Highlight Text When a User Scrolls Down to That Piece of Text"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/blog.master.dev/highlight-text-when-a-user-scrolls-down-to-that-piece-of-text.html
prev: /programming/css/articles/README.md
date: 2024-01-23
isOriginal: false
author:
  - name: Chris Coyier
    url: https://blog.master.dev/author/chriscoyier/
cover: https://blog.master.dev/wp-json/social-image-generator/v1/image/639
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
  name="Highlight Text When a User Scrolls Down to That Piece of Text"
  desc="I was reading a great post on Lene Saile's blog and noticed a cool little design feature on her site that highlights a line of text once you scroll to it."
  url="https://blog.master.dev/highlight-text-when-a-user-scrolls-down-to-that-piece-of-text/"
  logo="https://blog.master.dev/favicon.ico"
  preview="https://blog.master.dev/wp-json/social-image-generator/v1/image/639"/>

[<VPIcon icon="fas fa-globe"/>I was reading a great post on Lene Saile’s blog](https://lenesaile.com/en/blog/about-subgrid-and-colored-grid-lines/) and noticed a cool little design feature on her site that highlights a line of text once you scroll to it. Here’s a video so you can see what I mean:

<VidStack src="videopress/g8oFdeta" />

The highlighted line is done with a `<mark>` element in HTML, which feels right. I noticed the class name on Lene’s implementation is `.gsap-highlight` which implies GSAP is used which has as [a great Scroll Trigger plugin](https://gsap.com/docs/v3/Plugins/ScrollTrigger/). Let’s do this *without* JavaScript though, especially now that [**I’m hip to Scroll-Driven Animations**](/blog.master.dev/background-size-zooming-with-scroll-driven-animations.md).

---

## Basic HTML

A paragraph with a mark (with a class):

```html
<p>Lorem, ipsum dolor sit amet <mark class="scroll-highlight">consectetur adipisicing elit</mark>. Magnam voluptas aliquid, distinctio voluptatum neque qui modi. In adipisci ratione id officiis nulla veritatis, porro explicabo illum laudantium iure eius velit!</p>
```

---

## CSS Mark Styling in CSS

I just want a solid background on the mark. But I’m *not* going to use `background-color`. Instead I’m going to use `background-image`, because then I can control the `background-size` which I ultimately want to animate. So:

```css
mark.scroll-highlight {
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-color: transparent;
  background-image: linear-gradient(purple, purple);
}
```

![](https://i0.wp.com/blog.master.dev/wp-content/uploads/2024/01/Screenshot-2024-01-23-at-2.20.48%E2%80%AFPM.png?resize=1024%2C322&quality=80&ssl=1)

Now I can animate that `background-size` from `0% 100%` to `100% 100%` which is the look we’re after. It even works when the text breaks across lines which is a miracle.

![](https://i0.wp.com/blog.master.dev/wp-content/uploads/2024/01/CleanShot-2024-01-23-at-14.22.33.gif?resize=800%2C187&ssl=1)

Now it’s a matter of *when* to run the animation.

---

## Scroll-Driven Animation for the Mark

Here’s the whole trick:

```css
mark.scroll-highlight {
  background-size: 0 100%;
  background-repeat: no-repeat;
  background-color: transparent;
  background-image: linear-gradient(purple, purple);

  animation: mark-it linear;
  animation-fill-mode: forwards;
  animation-timeline: view();
  animation-iteration-count: 1;
  animation-range: contain 0% contain 25%;
}

@keyframes mark-it {
  0% {
    background-size: 0 100%;
  }
  100% {
    background-size: 100% 100%;
  }
}
```

The coolest part to me is the `animation-range` which gives us the opportunity to say when to start and end the animation with a solid amount of control. In the code above we’re saying to start the animation as soon as the element is fully within the viewport, then finish when it’s 25% of the way up the currently visible viewport.

![Here the element is maybe 20% up the current viewport, so the animation is 80% finished.](https://i0.wp.com/blog.master.dev/wp-content/uploads/2024/01/CleanShot-2024-01-23-at-14.29.33%402x.png?resize=1024%2C638&quality=80&ssl=1)

---

## Demo

Remember [<VPIcon icon="iconfont icon-caniuse"/>native support for Scroll-Driven Animations](https://caniuse.com/mdn-css_properties_animation-range) is essentially Chrome ‘n’ friends only right now. You could easily treat this as a progressive enhancement, wrapping the animation stuff in a `@supports (animation-timeline: view()) { }` block or however you wanna do it.

<CodePen
  user="anon"
  slug-hash="mdoMQay"
  title="Scroll Timeline <mark> Element"
  :default-tab="['css','result']"
  :theme="dark"/>

Demo video:

[![](https://i0.wp.com/blog.master.dev/wp-content/uploads/2024/03/snap-thumb.jpg?fit=1000%2C500&quality=89&ssl=1&resize=350%2C200)](https://blog.master.dev/chill-scroll-snapping-article-headers/ "Chill Scroll Snapping: Article Headers")

#### [**Chill Scroll Snapping: Article Headers**](/blog.master.dev/chill-scroll-snapping-article-headers.md "Chill Scroll Snapping: Article Headers")

CSS has a feature called scroll snapping. A lot of the demos and examples, rightfully so, focus around things that benefit highly from it. For instance, an image slider, carousel, or grid of things that just beg to be aligned after scrolling. But you don't have to be in such…

```component VPCard
{
  "title": "A Practical Introduction to Scroll-Driven Animations with CSS scroll() and view()",
  "desc": "If you were going to read one article to get you going with Scroll-Driven Animations from scratch, I think Adam Argyle has the one so far.",
  "link": "/blog.master.dev/a-practical-introduction-to-scroll-driven-animations-with-css-scroll-and-view.md",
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
  "title": "Highlight Text When a User Scrolls Down to That Piece of Text",
  "desc": "I was reading a great post on Lene Saile's blog and noticed a cool little design feature on her site that highlights a line of text once you scroll to it.",
  "link": "https://chanhi2000.github.io/bookshelf/blog.master.dev/highlight-text-when-a-user-scrolls-down-to-that-piece-of-text.html",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```
