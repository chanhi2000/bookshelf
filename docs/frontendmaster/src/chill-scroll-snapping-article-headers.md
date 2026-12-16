---
lang: en-US
title: "Chill Scroll Snapping: Article Headers"
description: "Article(s) > Chill Scroll Snapping: Article Headers"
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
      content: "Article(s) > Chill Scroll Snapping: Article Headers"
    - property: og:description
      content: "Chill Scroll Snapping: Article Headers"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/blog.master.dev/chill-scroll-snapping-article-headers.html
prev: /programming/css/articles/README.md
date: 2024-03-19
isOriginal: false
author:
  - name: Chris Coyier
    url: https://blog.master.dev/author/chriscoyier/
cover: https://blog.master.dev/wp-json/social-image-generator/v1/image/1295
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
  name="Chill Scroll Snapping: Article Headers"
  desc="CSS has a feature called scroll snapping. A lot of the demos and examples, rightfully so, focus around things that benefit highly from it. For instance,"
  url="https://blog.master.dev/chill-scroll-snapping-article-headers/"
  logo="https://blog.master.dev/favicon.ico"
  preview="https://blog.master.dev/wp-json/social-image-generator/v1/image/1295"/>

CSS has a feature called [<VPIcon icon="fa-brands fa-firefox"/>scroll snapping](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll_snap). A lot of the demos and examples, rightfully so, focus around things that benefit highly from it. For instance, [<VPIcon icon="fas fa-globe"/>an image slider](https://tannerhodges.github.io/snap-slider/), carousel, or [<VPIcon icon="fas fa-globe"/>grid of things](https://12daysofweb.dev/2022/css-scroll-snap/) that just beg to be aligned after scrolling.

But you don’t have to be in such a strict and rigid situation for scroll snapping to just be *a nice touch.* Instead you can think: *is there anything on this page that would look or feel nice if when you scrolled nearby it would snap into place?*

Maybe you have one of those “full viewport filling” headers to a page. If you added a scroll snapping point to the first element after that (e.g. `.article-header + :first-child`) then you could help users scroll right to it, whooshing past the giant header. Like:

<VidStack src="videopress.com/AdmF0zMo" />

Love it? Hate it? It’s just an idea. Some people really bristle against things that seem to take scrolling control away from them.

We could go a bit more chill.

What if just the headers of an article had scroll snapping points? That looks something like this, by the way:

```css
html {
  scroll-snap-type: y mandatory;
}

main {
  h2, h3 {
    scroll-snap-stop: normal;
    scroll-snap-align: start;
  }
}
```

Now you’ve got these headers that just so happen to line up very nicely at the top of the screen when you get close to them:

<YouTubeEmbed src="https://youtu.be/f7hte0cS" />

Gotta tell ya there: don’t hate it.

Here’s a demo where the headers are scroll snap points, plus the header itself, plus the very first thing after the header. I’ve also used a smidge of `scroll-margin-block-start` to push the snap point a little bit away from the header giving it some breathing room.

```css
main {
  max-width: 60ch;
  margin-inline: auto;
  h1,
  h2,
  > h1 + * {
    scroll-snap-stop: normal;
    scroll-snap-align: start;
  }
  > h1 + *,
  h2 {
    scroll-margin-block-start: 0.5rem;
  }
}

html {
  scroll-snap-type: y mandatory;
}
```

<CodePen
  user="anon"
  slug-hash="MWRyYde"
  title="Scroll Snap Titles"
  :default-tab="['css','result']"
  :theme="dark"/>

My main point isn’t “do exactly this”, it’s just that thinking about scroll snapping points in a design doesn’t have to be relegated to carousels. There is likely smaller and more chill opportunities to slap in snap point just to make something feel a bit more polished.

```component VPCard
{
  "title": "Swipeable Cards, Step by Step",
  "desc": "Start with a scrolling, snapping row of cards that works everywhere. Then we layer it up! Giving it more functionality when the browser supports (and loads) it all properly.",
  "link": "/blog.master.dev/swipeable-cards-step-by-step.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

```component VPCard
{
  "title": "How to Add and Remove Items From a Native CSS Carousel (…with CSS)",
  "desc": "It's already quite impressive you can build a carousel with no JS at all (in Chrome, for now, anyway) and with some checkbox-hack stuff we can control dynamically what is shown.",
  "link": "/blog.master.dev/how-to-add-and-remove-items-from-a-native-css-carousel-with-css.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

```component VPCard
{
  "title": "Quantity Query Carousel",
  "desc": ":has() makes quantities queries both easier and more powerful. We can alter how a grid is laid out and where the children go. Or, we can just blast it into a carousel. ",
  "link": "/blog.master.dev/quantity-query-carousel.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "Chill Scroll Snapping: Article Headers",
  "desc": "CSS has a feature called scroll snapping. A lot of the demos and examples, rightfully so, focus around things that benefit highly from it. For instance,",
  "link": "https://chanhi2000.github.io/bookshelf/blog.master.dev/chill-scroll-snapping-article-headers.html",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```
