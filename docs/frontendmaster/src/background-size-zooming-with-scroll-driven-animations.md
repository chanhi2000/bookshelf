---
lang: en-US
title: "Background Size Zooming with Scroll Driven Animations"
description: "Article(s) > Background Size Zooming with Scroll Driven Animations"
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
      content: "Article(s) > Background Size Zooming with Scroll Driven Animations"
    - property: og:description
      content: "Background Size Zooming with Scroll Driven Animations"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/blog.master.dev/background-size-zooming-with-scroll-driven-animations.html
prev: /programming/css/articles/README.md
date: 2024-01-04
isOriginal: false
author:
  - name: Chris Coyier
    url: https://blog.master.dev/author/chriscoyier/
cover: https://blog.master.dev/wp-json/social-image-generator/v1/image/330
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
  name="Background Size Zooming with Scroll Driven Animations"
  desc="I've seen all the excitement about scroll-driven animations. I'm excited too. Animations that use scroll position as a timeline rather than a time-based"
  url="https://blog.master.dev/background-size-zooming-with-scroll-driven-animations/"
  logo="https://blog.master.dev/favicon.ico"
  preview="https://blog.master.dev/wp-json/social-image-generator/v1/image/330"/>

I’ve seen all the excitement about [<VPIcon icon="fa-brands fa-firefox"/>scroll-driven animations](https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline). I’m excited too. Animations that use scroll position as a timeline rather than a time-based duration is just a clever idea. It’s something that websites have been using probably-too-much JavaScript for for a long time and it’s nice to see that kind of thing move to CSS where it belongs.

But I haven’t gotten a chance to play with it directly very much yet. So here I go!

This all got started because I got a nice email from a reader who had a very specific effect in mind they were trying to replicate on their own website. Somewhat inspired by [<VPIcon icon="fas fa-globe"/>Chung-Yun Yoo’s website](https://chungiyoo.com/), the idea is: **images that zoom in (or out) as you scroll.** They don’t change dimensions themselves, they just change how much of the image you can see in the space they already occupy. This doesn’t require too much trickery — you just set the `width`, `height`, and `background-size` and you can affect how much of an `<img>` you can see. Changing that `background-size` has the zooming affect.

This is what we’re after (video):

<VidStack src="https://assets.codepen.io/3/scroll-zoom.mp4" />

The trick is changing the `background-size` on scroll. This is normally something you’d use JavaScript for, like `scroll` event listeners on the document and/or `IntersectionObserver` stuff. But now, we can express what we want in Scroll-Driven Animations.

Bramus Van Damme has lots of good resources on Scroll-Driven Animations like [<VPIcon icon="fa-brands fa-chrome"/>this article](https://developer.chrome.com/docs/css-ui/scroll-driven-animations) and the site [<VPIcon icon="fas fa-globe"/>scroll-driven-animations.style](https://scroll-driven-animations.style/). The tool I found most helpful when trying to figure this out was this [View Progress Timeline](https://scroll-driven-animations.style/tools/view-timeline/progress/) tool. In this tool, you can see how a green box has an animation run *only during the time when it’s visible at all in the viewport*. I was very pleased to have that click for me, as before I saw this I thought that the timelines needed to be the entire scroll-length of the element. Good job, API!

<VidStack src="https://assets.codepen.io/3/scroll-driven.mp4" />

Note the `cover` keyword there that is helping us achieve that effect. It’s definitely worth a play with the other values to see what they do. Honestly I can imagine they are *all* useful in certain situations. Seeing the generated code, I was able to see that our image effect is quite simple to scaffold:

```css
.img {
  animation-range: cover 0% cover 100%;
  animation: the-animation linear;
  animation-timeline: view();
  animation-iteration-count: 1;
}

@keyframes the-animation {
  from {
    /* whatever */
  }
  to {
    /* whatever */
  }
}
```

In our case, we can flesh out the animation with just some `background-size` changes and we’re good! Here’s a basic demo you can scroll up and down:

<CodePen
  user="anon"
  slug-hash="KKEwBox"
  title="Background Size Changer with Scroll Driven Animations"
  :default-tab="['css','result']"
  :theme="dark"/>

::: note

As I write, scroll-driven animations are available in Chrome ‘n’ friends, flagged in Firefox, and not yet available in Safari. There is [a polyfill (<VPIcon icon="iconfont icon-github"/>`flackr/scroll-timeline`)](https://github.com/flackr/scroll-timeline), which that demo above loads, so it should work across all three.

:::

Those are the basics that achieve what I had in mind. Now here’s a Pen that uses the same animation across multiple elements, but sets where the animate to via CSS Custom Property.

<CodePen
  link="https://codepen.io/chriscoyier/pen/MWxaxVQ/1dbc568d8f8404b5c9ba2fe6388bca0d"
  title="Background Size Changer with Scroll Driven Animations 2"
  :default-tab="['css','result']"
  :theme="dark"/>

Funnnnn.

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
  "title": "A Scroll-Driven Animation... with a Duration",
  "desc": "Ryan Mulligan digs into a Jhey Tompkins Pen and discovers a neat little trick involving two @keyframe animations. The first is a ”trigger” animation that",
  "link": "/blog.master.dev/a-scroll-driven-animation-with-a-duration.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

```component VPCard
{
  "title": "Edge to Edge Text",
  "desc": "A rather exceptional CSS trick discovered by Roman Komarov that uses scroll driven animations to resize lines of text to fit exactly to their container.",
  "link": "/blog.master.dev/edge-to-edge-text.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "Background Size Zooming with Scroll Driven Animations",
  "desc": "I've seen all the excitement about scroll-driven animations. I'm excited too. Animations that use scroll position as a timeline rather than a time-based",
  "link": "https://chanhi2000.github.io/bookshelf/blog.master.dev/background-size-zooming-with-scroll-driven-animations.html",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```
