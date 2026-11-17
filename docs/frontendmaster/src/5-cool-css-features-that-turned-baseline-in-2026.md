---
lang: en-US
title: "5 Cool CSS Features That Turned Baseline in 2026"
description: "Article(s) > 5 Cool CSS Features That Turned Baseline in 2026"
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
      content: "Article(s) > 5 Cool CSS Features That Turned Baseline in 2026"
    - property: og:description
      content: "5 Cool CSS Features That Turned Baseline in 2026"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/blog.master.dev/5-cool-css-features-that-turned-baseline-in-2026.html
prev: /programming/css/articles/README.md
date: 2026-12-09
isOriginal: false
author:
  - name: Preethi Sam
    url: https://blog.master.dev/author/preethisam/
cover: https://blog.master.dev/wp-json/social-image-generator/v1/image/12231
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
  name="5 Cool CSS Features That Turned Baseline in 2026"
  desc="A look back at five notable CSS features that earned Baseline status in 2026: @scope, container style queries, the sibling-* functions, progress(), and scroll-driven animations."
  url="https://blog.master.dev/5-cool-css-features-that-turned-baseline-in-2026/"
  logo="https://blog.master.dev/favicon.ico"
  preview="https://blog.master.dev/wp-json/social-image-generator/v1/image/12231"/>

I’m pretty sure it was January 2026… yesterday. I must’ve blinked. The world of CSS, however, moved at a steady pace. There were a handful of new proposals, plenty of browser support rollouts, and several Baseline additions.

Since ~2020, any HTML, CSS, and JavaScript feature donning the Baseline badge has been deemed safe to use across major web browsers due to its widespread support.

Let’s take a look at some of the notable CSS features that received the Baseline status in this year’s batch.

---

## `@scope`

```css
@scope (<scope-start>) to (<scope-end>) { }
```

This one’s my favorite on the list. `@scope` became Baseline in early spring just as we were finally settling into the new year.

<BaselineStatus featureid="scope" />

To define it, I’d say `@scope` is CSS **selector matching isolated to a DOM subtree**, with no added selector specificity. In other words, selection self-containment at its best.

In `@scope`, selectors are matched only within the subtree originating from the scope root. Which means the styles we put down for an element and its descendants (excluding any declared as scope limit) will not leak into identical selector rules elsewhere.

It’s good for donut selection, as well as just compartmentalizing component or module rulesets.

```component VPCard
{
  "title": "The Drill-Down Menu with Details and @scope",
  "desc": "Even if you nest details elements, you can ensure only one level of them is open at a time, making a menu you can drill down (and up!) from.",
  "link": "/blog.master.dev/the-drill-down-menu-with-details-and-scope.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

<CodePen
  user="anon"
  slug-hash="qEamPyp"
  title="Drill-Down Menu"
  :default-tab="['css','result']"
  :theme="dark"/>

---

## Container Style Queries

```css
@container style(<style-feature>) { }
```

The container queries in general moved from proposal to browser support relatively (and remarkably) quickly.

<BaselineStatus featureid="container-style-queries" />

Alas, for the style queries specifically, some expectations had to be managed when we realized we wouldn’t be able to query standard CSS properties just yet.

Not all was lost, though. It turned out that, unlike standard properties, **querying the custom properties was safer**, with less risk of styling loops, and thus came to fruition with no hiccups.

In 2023, its first browser release happened, and full browser support was achieved in late spring of this year, making the container style queries officially Baseline.

It’s useful for state-driven and context-aware styling, like for themes. Also just to craft some easy-to-comprehend conditions.

```component VPCard
{
  "title": "true or false in CSS",
  "desc": "CSS doesn’t have a boolean type, but it does have the true and false keywords. Register a custom property that only accepts them, flip it with :has(), and container style queries turn messy :checked selector combinations into readable conditions.",
  "link": "/blog.master.dev/true-or-false-in-css.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```


<CodePen
  link="https://codepen.io/editor/rpsthecoder/pen/01a1728b-b05b-76d5-8c08-26635df53d6f"
  title="true or false in CSS"
  :default-tab="['css','result']"
  :theme="dark"/>

---

## `sibling-*`

```css
sibling-count()
sibling-index()
```

We all saw this one coming. It was just a matter of time.

The `sibling-*` functions proposal had been around for a while, and last year we celebrated their browser rollouts, thinking of the countless `:nth-child()` selectors dodged in the future by being able to **use index values in computations**.

A brand new era for staggered animations was born, among other things.

But Firefox needed a bit more time to do some rearrangements in its architecture to be able to pull live values from tree counting.

And this August, `sibling-*` functions achieved Baseline status with that month’s Firefox stable release.

<BaselineStatus featureid="sibling-count" />

```component VPCard
{
  "title": "Staggered Animation with CSS sibling-* Functions",
  "desc": "The new CSS sibling-index() (and -count()) functions are perfect for staggered timing affects. This goes a little step further staggering both before and after a selected element.",
  "link": "/blog.master.dev/staggered-animation-with-css-sibling-functions.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

<CodePen
  user="anon"
  slug-hash="EaPREMe"
  title="Staggered Animation with `sibling-*` CSS Functions"
  :default-tab="['css','result']"
  :theme="dark"/>

---

## `progress()`

```css
progress( [no-clamp]? value, start, end )
```

The fall saw an unexpected (for me) but cordially welcomed addition to the Baseline roster: CSS `progress()`.

<BaselineStatus featureid="progress-function" />

It’s a piece of math made simple, and is highly adaptable because the function returns a unitless number that can work with other units.

What’s the math? **Map a value range between 0 and 1.**

What’s it useful for? Responsive layouts, fluid scaling, normalization of units, just to name a few. You can also use it as a flag of sorts to know where a value falls in a given range.

```component VPCard
{
  "title": "Comparing Values With CSS progress()",
  "desc": "The new CSS progress() function maps a given value to a range. Super useful for responsive layouts, responsive typography, and fun tricks. ",
  "link": "/blog.master.dev/comparing-values-with-css-progress.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

<CodePen
  link="https://codepen.io/editor/rpsthecoder/pen/01a06bba-a1db-72d0-bd41-b316ceafc5de"
  title="Progressive display with CSS progress()"
  :default-tab="['css','result']"
  :theme="dark"/>

---

## Scroll-Driven Animations

```css
scroll( [ <scroller> || <axis> ]? )
scroll-timeline: [ <dashed-ident> <axis>? ]#

view( [ <axis> || <inset> ]? )
view-timeline: [ <dashed-ident> [ <axis> || <inset> ]? ]#

animation-timeline: <single-animation-timeline>#

timeline-scope: --my-scroll, --my-view;
```

I’ll bookmark this year in CSS with scroll-driven animations.

The early proposals for this feature predate the pandemic. Over the last few years, browser support grew steadily, as did the visual effects on many carousels out there. In fact, it’ll be rare now to see a carousel not embodied by some kind of scroll-driven spirit.

Whole-page scrolling effects such as content reveal and scrollytelling also got a boost, and these animations are useful even when scrolling isn’t involved.

But the cherry on top was the `timeline-scope` property, which was also what held back full support for scroll-driven animations, due to Firefox lacking support for it.

With `timeline-scope`, the **scrolling on an element can animate other elements** on the page if the timeline is hoisted up to a common ancestor.

This October, that last hurdle was crossed, earning a Baseline title for this much-loved feature.

<BaselineStatus featureid="scroll-driven-animations" />

```component VPCard
{
  "title": "Background Image Refraction in CSS",
  "desc": "",
  "link": "/blog.master.dev/background-image-refraction-in-css.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

<CodePen
  user="editor/anon"
  slug-hash="01a01e66-ca06-749e-81c8-d4c025549948"
  title="N/A"
  :default-tab="['css','result']"
  :theme="dark"/>

---

Congrats and thanks to everyone involved in the development and implementation of these features and many others.

On to next year!

```css
#2027-baseline {
  cursor: wait;
}
```

```component VPCard
{
  "title": "How to @scope CSS Now That It’s Baseline",
  "desc": "There is a way to declare a scope on a specific selector, a specific selector *down to* another selector, or with no ",
  "link": "https://chanhi2000.github.io/bookshelf/blog.master.dev/how-to-scope-css-now-that-its-baseline.html",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

```component VPCard
{
  "title": "Browserslist & Baseline",
  "desc": "I saw Tony Conway & Jeremy Wagner’s post on web.dev, Use Baseline with Browserslist, and I had a little play with it myself (saved live stream). Allow me to write down what I know and what I learned. So here’s Browserslist. Browserslist is the developer community at it’s best. There are a bunch of tools […]",
  "link": "https://chanhi2000.github.io/bookshelf/blog.master.dev/browserslist-baseline.html",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

[![](https://i0.wp.com/blog.master.dev/wp-content/uploads/2024/01/baseline-thumb.jpg?fit=1000%2C500&quality=89&ssl=1&resize=350%2C200)](https://blog.master.dev/minor-confusion-about-baseline/ "Minor Confusion about Baseline")

#### [**Minor Confusion about Baseline**](/blog.master.dev/minor-confusion-about-baseline.md# "Minor Confusion about Baseline")

Google has this little UI widget called Baseline that is intended to show you when Web Platform features are supported across a "baseline" of browser support. I'm a little confused by it. It could just be me. I suppose I'm looking either to be enlightened, or to offer this as…

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "5 Cool CSS Features That Turned Baseline in 2026",
  "desc": "A look back at five notable CSS features that earned Baseline status in 2026: @scope, container style queries, the sibling-* functions, progress(), and scroll-driven animations.",
  "link": "https://chanhi2000.github.io/bookshelf/blog.master.dev/5-cool-css-features-that-turned-baseline-in-2026.html",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```
