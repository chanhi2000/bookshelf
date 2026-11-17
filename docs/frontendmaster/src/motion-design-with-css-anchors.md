---
lang: en-US
title: "Motion Design with CSS Anchors"
description: "Article(s) > Motion Design with CSS Anchors"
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
      content: "Article(s) > Motion Design with CSS Anchors"
    - property: og:description
      content: "Motion Design with CSS Anchors"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/blog.master.dev/motion-design-with-css-anchors.html
prev: /programming/css/articles/README.md
date: 2026-11-25
isOriginal: false
author:
  - name: Preethi Sam
    url: https://blog.master.dev/author/preethisam/
cover: https://blog.master.dev/wp-json/social-image-generator/v1/image/12125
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
  name="Motion Design with CSS Anchors"
  desc="CSS anchor positioning is usually about tethering one element to another, but switching which anchor an element is attached to (and animating between them) turns anchors into waypoints for slick motion effects with very little code."
  url="https://blog.master.dev/motion-design-with-css-anchors/"
  logo="https://blog.master.dev/favicon.ico"
  preview="https://blog.master.dev/wp-json/social-image-generator/v1/image/12125"/>

It sounds like a paradox, but CSS anchors, typically used to tether elements to one another, are even more practical when elements have to break free from their places.

Anchors position elements relative to each other. A tooltip to a control, for instance. **The _anchored element_ is bound to its _anchor_ and moves whenever the anchor moves** to maintain their connection.

But anchored elements can also, so to speak, free themselves from their anchors and move elsewhere when they attach to another.

We can use that to **create waypoints for an element to travel through**, resulting in a slick motion effect.

Hover over the text in the demos below to see it in action.

<CodePen
  link="https://codepen.io/editor/rpsthecoder/pen/01a20ce8-5155-7392-b1c6-7da698176673"
  title="Motion design with anchor animation"
  :default-tab="['css','result']"
  :theme="dark"/>

<CodePen
  link="https://codepen.io/editor/rpsthecoder/pen/01a20ce8-8d11-7750-8941-6d052ac3ddf5"
  title="Motion design with anchor animation"
  :default-tab="['css','result']"
  :theme="dark"/>

<CodePen
  link="https://codepen.io/editor/rpsthecoder/pen/01a20cec-235b-7638-8565-bdec2f3d8b0e"
  title="Motion design with anchor animation"
  :default-tab="['css','result']"
  :theme="dark"/>

Let’s start with the first example and follow the logo. It moves around, reveals a tagline, then returns to its original position inside the word.

In the pre-anchor era, this would involve tracking the arbitrary positions and sizes of the word, and the beginning and end of the tagline. That’s followed by animations to move the logo between those exact coordinates. We can avoid all of that now.

Let’s see what we can do instead.

::: note

At the time of writing, Firefox successfully updates the anchor names during animation but doesn’t yet perform the smooth inset transitions that result.

:::

---

## The Anchored Element

The star of the demo is the logo. This is our anchored element, and to establish that, we change its `position` to `absolute` (for movement within a non-static ancestor) or `fixed` (for movement within the viewport).

```xml
<header>
  <h1>
    The <span class="letter">C</span><img class="logo" src="logo.svg">dePen Blocks
  </h1>
  <p class="tagline">
    A build plan based on your Pen
  </p>
</header>
```

```css
.logo {
  position: absolute;
}
```

The logo inside `<h1>` is now free, but *too* free. We have to anchor it to the letter it’s right next to (`.letter`), which is also its starting position in the upcoming animation.

---

## The Anchors

```css
h1 {
  --logoHgt: 0.65em;
}
.letter { /* The letter 'C' in the demo */
  anchor-name: --letterAnc;
  /* Maintain some space for the logo at right */
  margin-right: calc(var(--logoHgt) + 0.05em);
}
.logo {
  position: absolute;
  position-anchor: --letterAnc;
  top: calc(anchor(center) - (var(--logoHgt) / 2));
  left: anchor(right);
}
```

The letter ‘C’ is designated as an anchor using `anchor-name: --letterAnc`.

The logo is then attached to that anchor name using the `position-anchor` property. This establishes the logo as the element anchored to the letter.

Finally, the logo’s top-left corner (`top` and `left`) is aligned with the letter’s mid-right position (`anchor(center)` and `anchor(right)`).

The second anchor in our demo is the tagline. It’s initially hidden with clipping.

```css
.tagline {
  anchor-name: --taglineAnc;
  clip-path: inset(0 100% 0 0);
}
```

That’s it. The waypoints are laid out. On to the animation now.

---

## The Animations

We need two animations: one to move the logo, and another to reveal the tagline.

```css
header:hover {
  .logo, .tagline {
    animation: 1.5s linear forwards;
  }
  .logo {
    animation-name: moveLogo;
  }
  .tagline {
    animation-name: revealLine;
  }
}

@keyframes moveLogo {
  20% {
    top: calc(anchor(--taglineAnc bottom) - var(--logoHgt));
    left: anchor(--taglineAnc left);
    rotate: 360deg;
  }
  80% {
    top: calc(anchor(--taglineAnc bottom) - var(--logoHgt));
    left: anchor(--taglineAnc right);
    rotate: -360deg;
  }
  100% {
    top: calc(anchor(center) - (var(--logoHgt) / 2));
    left: anchor(right);
  }
}
```

At `20%`, the logo’s top-left corner reaches the tagline’s (`--taglineAnc`) bottom-left corner. It also rotates.

At `80%`, the logo moves to the tagline’s right corner while maintaining its vertical position. It rotates the other way.

At `100%`, the logo returns to its starting position, at the mid-right position of the letter. When an anchor name is not explicitly provided in `anchor()`, it uses the `position-anchor` value.

The above snippet can also be written like this to avoid repeating values:

```css
@keyframes moveLogo {
  20% {
    left: anchor(--taglineAnc left);
    rotate: 360deg;
  }
  20%, 80% {
    top: calc(anchor(--taglineAnc bottom) - var(--logoHgt));
  }
  80% {
    left: anchor(--taglineAnc right);
    rotate: -360deg;
  }
  100% {
    left: anchor(right);
    top: calc(anchor(center) - (var(--logoHgt) / 2));
  }
}
```

Simultaneously, the other animation is also running. The tagline reveal starts at `20%` and ends at `80%` to sync with the logo’s arrival and departure.

```css
@keyframes revealLine {
  20% {
    clip-path: inset(0 100% 0 0);
    opacity: 0;
  }
  80%, 100% {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
}
```

<CodePen
  link="https://codepen.io/editor/rpsthecoder/pen/01a20ce8-5155-7392-b1c6-7da698176673"
  title="Motion design with anchor animation"
  :default-tab="['css','result']"
  :theme="dark"/>

We didn’t have to do much beyond pacing the animation through the desired intervals. The browser handled figuring out what’s where and moving the logo to the different anchors.

---

## More Examples

In the example above, we updated the anchored element to change which anchor it was attached to. We’ll do the same thing again, but for more than one anchored element, and use `transition` for the animation.

```xml
<!-- a to-do list -->
<menu>
  <li>
    <div class="todo">
      <input type="checkbox" aria-label="delete todo item">
      <p>Pick a theme</p>
    </div>
  </li>
  <!-- more items -->
</menu>

<div id="trash">
  <!-- trash icon -->
</div>
```

When a to-do item is checked, it flies toward the trash icon while shrinking and fading away.

That means the trash icon is our final anchor.

```css
#trash {
  anchor-name: --trashAnc;
}
```

The to-do items are the anchored elements, which are initially anchored to their list containers.

```css
li {
  anchor-name: --todoAnc;
  anchor-scope: --todoAnc;
}
.todo {
  position: absolute;
  /* Anchor this to the parent <li> and cover it */
  inset: anchor(--todoAnc inside); /* matches left to left, top to top, etc. */
}
```

`anchor-scope` makes sure subsequent `<li>` elements don’t override one another by scoping the anchor name to each individual `<li>` element.

On checking a to-do item, its anchor changes to the trash icon (`--trashAnc`).

```css
.todo {
  /* ... */
  transition-duration: 0.6s;
  transition-property: inset, scale;
}
.todo:has(:checked) {
  inset: anchor(--trashAnc inside);
  scale: 0;
}
```

<CodePen
  link="https://codepen.io/editor/rpsthecoder/pen/01a20ce8-8d11-7750-8941-6d052ac3ddf5"
  title="Motion design with anchor animation"
  :default-tab="['css','result']"
  :theme="dark"/>

So far, we’ve updated the anchored elements. Now, let’s try changing the anchor itself.

```xml
<div id="indicator"></div>
<menu>
  <li>
    <input type="radio" name="r" id="r1" checked>
    <label for="r1">8 AM to 10 AM</label>
  </li>
  <li>
    <input type="radio" name="r" id="r2">
    <label for="r2">10 AM to 12 PM</label>
  </li>
  <!-- ... -->
</menu>
```

```css
/* Chosen time slot */
li:has(:checked) {
  anchor-name: --chosenAnc;
}
/* The red dot */
#indicator {
  position:   fixed;
  bottom:     anchor(--chosenAnc outside);
  left:       anchor(--chosenAnc center);
  translate:  -50% 50%;
}
```

The `--chosenAnc` anchor name is dynamically assigned to whichever time slot is chosen, replacing the previously selected time slot as the anchor.

The red dot indicator, which remains anchored to the element carrying the anchor name `--chosenAnc`, then smoothly moves to the selected slot.

<CodePen
  link="https://codepen.io/editor/rpsthecoder/pen/01a20cec-235b-7638-8565-bdec2f3d8b0e"
  title="Motion design with anchor animation"
  title="N/A"
  :default-tab="['css','result']"
  :theme="dark"/>

Animations like these could be useful in UIs for data flow, timelines, or reordering items. They could also help a mascot or logo move around different parts of a webpage for onboarding or tips. We only have to set up a group of relevant anchors and rotate through them, making each one the anchor for the element at the right time using the animatable inset properties.

```component VPCard
{
  "title": "Managing Anchor Associations With Data Attributes and Advanced attr()",
  "desc": "There is no `anchor` attribute in HTML, it was decided CSS `anchor-name` / `position-anchor` was the way to go. But modern CSS functions can get us there anyway.",
  "link": "/blog.master.dev/managing-anchor-associations-with-data-attributes-and-advanced-attr.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

```component VPCard
{
  "title": "The Big Gotcha of Anchor Positioning",
  "desc": "As it stands, you have to think about the layout engine and whether an element is ",
  "link": "/blog.master.dev/the-big-gotcha-of-anchor-positioning.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

```component VPCard
{
  "title": "Anchored Menus and a Lesson in Scoping",
  "desc": "Turns out `anchor-scope` is pretty darn useful for button/menu setups that will appear multiple times on the same page.",
  "link": "/blog.master.dev/anchored-menus-and-a-lesson-in-scoping.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "Motion Design with CSS Anchors",
  "desc": "CSS anchor positioning is usually about tethering one element to another, but switching which anchor an element is attached to (and animating between them) turns anchors into waypoints for slick motion effects with very little code.",
  "link": "https://chanhi2000.github.io/bookshelf/blog.master.dev/motion-design-with-css-anchors.html",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```
