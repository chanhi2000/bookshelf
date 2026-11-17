---
lang: en-US
title: "Elastic/Stretching UI With CSS Anchors"
description: "Article(s) > Elastic/Stretching UI With CSS Anchors"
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
      content: "Article(s) > Elastic/Stretching UI With CSS Anchors"
    - property: og:description
      content: "Elastic/Stretching UI With CSS Anchors"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/blog.master.dev/elastic-stretching-ui-with-css-anchors.html
prev: /programming/css/articles/README.md
date: 2026-12-02
isOriginal: false
author:
  - name: Preethi Sam
    url: https://blog.master.dev/author/preethisam/
cover: https://blog.master.dev/wp-json/social-image-generator/v1/image/12192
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
  name="Elastic/Stretching UI With CSS Anchors"
  desc="Opposing insets normally stretch a positioned element across its container. Point those insets at CSS anchors instead, and you get an element that stretches between anchors, which is exactly what you need for a stretchy selection indicator that snaps from one option to the next."
  url="https://blog.master.dev/elastic-stretching-ui-with-css-anchors/"
  logo="https://blog.master.dev/favicon.ico"
  preview="https://blog.master.dev/wp-json/social-image-generator/v1/image/12192"/>

Opposing insets, like using both `left: 0` and `right: 0`, usually force positioned elements to fill their container or viewport. Add CSS anchors to the equation, and we’ve got ourselves stretchy/elastic elements that dynamically stretch between their anchors.

It creates a visual effect, say for when a selection indicator goes from one item to another.

Like these:

<CodePen
  link="https://codepen.io/editor/rpsthecoder/pen/01a22bfb-a36d-7741-9683-f3ef3dbcbc1a"
  title="Elastic/Stretching Toggle"
  :default-tab="['css','result']"
  :theme="dark"/>

<CodePen
  link="https://codepen.io/editor/rpsthecoder/pen/01a20cfc-905f-764d-862f-f50707be8aab"
  title="Elastic/Stretching Selection Indicator"
  :default-tab="['css','result']"
  :theme="dark"/>

---

## Example 1. A Stretchy Toggle

Let’s start with the simple one: the dark/light toggle. It’s a couple of radio buttons with the same `name`, kept in a list. There’s also the indicator, the one that stretches, in the list.

The indicator can be placed anywhere. I just want to keep the related markup together.

```xml
<menu id="toggleCtl">
  <li>
    <div id="toggleIndicator"></div>
  </li>
  <li>
    <input type="radio" name="r" id="darkRb" checked>
    <label for="darkRb">Dark</label>
  </li>
  <li>
    <input type="radio" name="r" id="lightRb">
    <label for="lightRb">Light</label>
  </li>
</menu>
```

### Anchoring

We’re now going to **turn the indicator into an anchored element**, which is simple: give it the position value `absolute` or `fixed` and then attach it to an anchor.

```css
#toggleIndicator {
  position: absolute;
}
```

The indicator should anchor to either the dark or light option. **We apply an anchor name to whichever one is currently selected.**

```css
li:has(:checked) {
  anchor-name: --chosenAnc;
}
```

Next, we link the indicator to `--chosenAnc` by declaring `inset` with an `anchor()` value, both making the connection and stretching the indicator to be the same dimension as its anchor.

```css
#toggleIndicator {
  position: absolute;
  inset: anchor(--chosenAnc inside);
  /* The above translates to
     top    = anchor(--chosenAnc top)
     left   = anchor(--chosenAnc left)
     bottom = anchor(--chosenAnc bottom)
     right  = anchor(--chosenAnc right)
  */
}
```

Now whichever option is selected, the indicator goes to it and its edges align with those of its anchor.

### Animation

To animate that movement and create the elastic effect, we apply a `transition` that **targets the indicator’s left or right sides with different delays** based on the selection.

Here’s why we target the sides to create the stretchiness: moving one edge first stretches the element, then a moment later we move the opposite edge, shrinking the element back to the original size.

```css
#toggleIndicator {
  /* ... */
  transition-time: 0.6s; 
  transition-delay: 0.6s, 0s, 0s;
}
/* When light is chosen */
#toggleCtl:has(#lightRb:checked) #toggleIndicator { 
  background:  beige;
  transition-property: left, right, background-color;
}
/* When dark is chosen */
#toggleCtl:has(#darkRb:checked) #toggleIndicator { 
  background:  lightgrey;
  transition-property: right, left, background-color;
}
```

When the indicator goes from dark to light (left to right), the left side gets a delay of `0.6s`. Going the other way, the right side gets the delay.

<CodePen
  link="https://codepen.io/editor/rpsthecoder/pen/01a22bfb-a36d-7741-9683-f3ef3dbcbc1a"
  title="Elastic/Stretching Toggle"
  :default-tab="['css','result']"
  :theme="dark"/>

---

## Example 2. A Stretchy Active Nav Indicator

The above example showed two options. We knew which one was the anchor at a given time and the direction to move the indicator towards when the selection changes. Let’s do the same thing, but with more than two options.

This time **the new option could be in any direction**, so we handle this a little differently.

```xml
<menu>
  <li>
    <div id="indicator"></div>
  <li>
    <input type="radio" name="r" id="r1" checked>
    <label for="r1">Home</label>
  <li>
    <input type="radio" name="r" id="r2">
    <label for="r2">Pay</label>
  <li>
    <input type="radio" name="r" id="r3">
    <label for="r3">Cards</label>
  <li>
    <input type="radio" name="r" id="r5">
    <label for="r5">Services</label>
</menu>
```

### Track Selection

The first thing we do is make sure we know, along with the currently selected option, **which one was previously chosen**. We use JavaScript to apply a class name to the last chosen element.

```js
let prev = document.querySelector('li:has(:checked)'), prior;
document.querySelector('menu').addEventListener('change', e => {
  // Remove 'prev' from the item selected two steps ago
  prior?.classList.remove('prev');
  // Add 'prev' to the item selected one step ago
  prev?.classList.add('prev');
  // 'prior' becomes the old 'prev', and 'prev' becomes the current item
  [prior, prev] = [prev, e.target.closest('li')];
});
```

The code saves the currently selected item to `prev`. When a new selection is made, if there’s a previous one (`prev` already exists), it gets the class name `'prev'`.

This way, it tracks the previously chosen item by transferring the class name each time.

### Anchoring

```css
#indicator {
  position: absolute;
  inset: min(anchor(--currAnc inside), anchor(--prevAnc inside));
  transition: inset 0.6s;
}
```

Same as the first example, **the indicator is the anchored element**, positioned `absolute`.

**Its `inset` values, however, are made up of one of two or both of the anchors’ edges, depending on the current and the previously selected items.**

Like I mentioned before, we don’t know which side the newly chosen item is going to be on relative to the previous one. **By using `min()`, we make sure the closest inset edges of both the anchors are considered when the indicator relocates from the old one to the new.** We’ll see in a moment how this affects the result.

### Animation

Since we can’t tell if the `left` or `right` edge of the indicator needs to move first, we **apply animations to the anchors** instead.

When a new item is selected, it gets the `--currAnc` anchor name and the previous one gets `--prevAnc` right away.

A moment later, the current one gets both `--prevAnc` and `--currAnc`, and the previous one gets `none`.

```css
/* Current chosen item */
li:has(:checked) {
  animation: 0.3s setCurrAnc forwards steps(1);
}
/* Previously chosen item */
.prev { /* class 'prev' is added by JS */
  animation: 0.3s setPrevAnc forwards steps(1);
}
@keyframes setCurrAnc {
  0%    { anchor-name: --currAnc; }
  100%  { anchor-name: --prevAnc, --currAnc; }
}
@keyframes setPrevAnc {
  0%    { anchor-name: --prevAnc; }
  100%  { anchor-name: none; }
}
```

Now, whichever item is chosen, the indicator moves to it.

Say the previously selected item is on the left (where the indicator also is) and the current one is on the right.

The indicator’s right edge goes to the current anchor’s right edge (the closest right edge to the container’s right edge) while its left edge remains where it is on the previous anchor (the closest left edge to the container’s left edge).

At the end of the animation, the indicator’s left edge, too, then goes to the current one since it now has both the anchor names: `--prevAnc, --currAnc`.

<CodePen
  link="https://codepen.io/editor/rpsthecoder/pen/01a20cfc-905f-764d-862f-f50707be8aab"
  title="Elastic/Stretching Selection Indicator"
  :default-tab="['css','result']"
  :theme="dark"/>

The key to the stretchy effect is to either pull the anchored element between different anchors in opposite directions or simply animate the opposite edges with different timings.

::: note

Since an anchored element is also by default a positioned element (`absolute` or `fixed`), it expands to the edges we anchor it to, producing the stretchy effect.

:::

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
  "title": "Managing Anchor Associations With Data Attributes and Advanced attr()",
  "desc": "There is no `anchor` attribute in HTML, it was decided CSS `anchor-name` / `position-anchor` was the way to go. But modern CSS functions can get us there anyway.",
  "link": "/blog.master.dev/managing-anchor-associations-with-data-attributes-and-advanced-attr.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

```component VPCard
{
  "title": "A11Y Linting HTML with CSS",
  "desc": "Will Mendes has a bit of CSS to highlight accessibility issues on HTML elements. Things like missing alt text and labels that aren’t linked properly to inputs. If you want to try it out quick on a website, I wrapped it in a little injection JavaScript so you could paste it in the console wherever. […]",
  "link": "/blog.master.dev/a11y-linting-html-with-css.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "Elastic/Stretching UI With CSS Anchors",
  "desc": "Opposing insets normally stretch a positioned element across its container. Point those insets at CSS anchors instead, and you get an element that stretches between anchors, which is exactly what you need for a stretchy selection indicator that snaps from one option to the next.",
  "link": "https://chanhi2000.github.io/bookshelf/blog.master.dev/elastic-stretching-ui-with-css-anchors.html",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```
