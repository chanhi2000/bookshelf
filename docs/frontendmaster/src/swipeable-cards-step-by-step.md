---
lang: en-US
title: "Swipeable Cards, Step by Step"
description: "Article(s) > Swipeable Cards, Step by Step"
icon: fa-brands fa-css3-alt
category:
  - CSS
  - JavaScript
  - Article(s)
tag:
  - blog
  - blog.master.dev
  - css
  - js
  - javascript
head:
  - - meta:
    - property: og:title
      content: "Article(s) > Swipeable Cards, Step by Step"
    - property: og:description
      content: "Swipeable Cards, Step by Step"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/blog.master.dev/swipeable-cards-step-by-step.html
prev: /programming/css/articles/README.md
date: 2026-12-11
isOriginal: false
author:
  - name: Chris Coyier
    url: https://blog.master.dev/author/chriscoyier/
cover: https://blog.master.dev/wp-json/social-image-generator/v1/image/12450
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

```component VPCard
{
  "title": "JavaScript > Article(s)",
  "desc": "Article(s)",
  "link": "/programming/js/articles/README.md",
  "logo": "/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

[[toc]]

---

<SiteInfo
  name="Swipeable Cards, Step by Step"
  desc="Start with a scrolling, snapping row of cards that works everywhere. Then we layer it up! Giving it more functionality when the browser supports (and loads) it all properly."
  url="https://blog.master.dev/swipeable-cards-step-by-step/"
  logo="https://blog.master.dev/favicon.ico"
  preview="https://blog.master.dev/wp-json/social-image-generator/v1/image/12450"/>

We’re gonna build a horizontal row of cards you can swipe though.

Woah buddy, I already got ahead of myself. You can *scroll* through them, I should say. And there are *navigational dots* to show where you are and jump to cards. On touch screens you can get all swipey. There is a decent amount to cover here for a fairly simple interative pattern.

Basically we’re building a carousel (sorry), but one that handles touch nicely. On a phone, you’ll be able to put your finger on a card and move it either direction, then have it settle into place when you let go. Hopefully it’s pretty satisfying.

The good news is that the web platform does a good bit of this for us now. The plan is to start with the old-school version that works everywhere, layer on the newer CSS carousel features, and then deal with the one thing CSS can’t quite do: letting mouse users *grab* a card too.

---

## Step 1: It’s Just a Scroller

The foundation is that the cards (I say “cards”, but it could be “whatever”) are in a horizontally scrolling container. There are too many of them to fit, so the container scrolls. This means we’ll have a scrolling affordance for free in the form of a scrollbar, and touch devices will give us a grab-and-move behavior also for free, and it’ll be decently nice on mobile, with all the momentum and rubber-banding the operating system has spent years tuning. No need to monkey with that right out of the gate.

So the HTML is a list of cards, each with an ID we can link to:

```xml
<ul class="carousel">
  <li class="card" id="card-1">
    <span class="emoji">🥪</span>
    <h2>Reuben</h2>
    <p>Corned beef, kraut, Swiss, and rye.</p>
  </li>
  <li class="card" id="card-2">
    ...
  </li>
  <!-- more cards -->
</ul>
```

Then we lay them out in a row and let the row scroll.

Let’s give it a classy feature right away as well in the form of **scroll snapping.** With that in place, any given card will always comes to rest in the middle, so it feels nicely nestled there, not hanging off the side half way or whatever.

```css
.carousel {
  --card-size: min(75vw, 300px);

  display: flex;
  gap: 1rem;
  /* Space on edges of the container, 
     so the first and last cards can 
     sit in the middle */
  padding-inline: calc(50% - var(--card-size) / 2);

  overflow-x: auto;
  overscroll-behavior-x: contain;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;

  @media (prefers-reduced-motion: no-preference) {
    scroll-behavior: smooth;
  }
}

.card {
  flex: 0 0 var(--card-size);
  aspect-ratio: 3 / 4;
  scroll-snap-align: center;
  scroll-snap-stop: always;
}
```

A few of those lines are doing more work than they look like:

- The `padding-inline` math is half the scroller *minus half a card*. Without it, the first and last cards can never reach the center, because there is nothing to scroll past.
- `scroll-snap-stop: always` means a big flick moves one card, not four. That feels right for cards, but is utltimately your call. If this was astrip of little thumbnail images or something, you’d leave it off because you’d *want* to be able to scroll quicker.
- `overscroll-behavior-x: contain` stops a swipe at the end of the row from turning into the browser’s “go back a page” gesture. Look at us caring about UX.

For navigation, the classic move is a row of dots that are literally just jump links to those IDs:

```xml
<nav class="dots" aria-label="Jump to a card">
  <a href="#card-1">Reuben</a>
  <a href="#card-2">Bánh Mì</a>
  <a href="#card-3">BLT</a>
  ...
</nav>
```

Old school jump links! No JavaScript. Click a “dot”, the browser scrolls that card into view, and `scroll-behavior: smooth` makes it glide there. This is basically [a demo I made ages ago (<VPIcon icon="fa-brands fa-codepen"/>`chriscoyier`)](https://codepen.io/editor/chriscoyier/pen/016a9291-9aa8-72c7-a3c2-ba7248d789b2), cleaned up a bit.

<CodePen
  link="https://codepen.io/editor/chriscoyier/pen/01a2655e-d01f-7096-b507-78893028fffa"
  title="Swipeable Cards: Step 1 (scroll snapping + jump links)"
  :default-tab="['css','result']"
  :theme="dark"/>

*Nearly* shippable, I’d say. But two problems… (1) The dots don’t know which card is current, so the “active” card isn’t highlighted. And (2) there are no previous and next buttons (not always required, but we’re going there). Both *used to* mean reaching for JavaScript, but we’re cooler than that now.

---

## Step 2: Scroll Buttons From CSS

CSS can now ask the browser to make the buttons for us. A scroll container gets a `::scroll-button()` pseudo-element for each direction, and it only shows up once you give it `content`.

Fair warning:

<BaselineStatus featureid="scroll-buttons" />

We’ve got a solid scrollable container foundation where this isn’t 100% required, so it’s fine. And in browsers that support this, it gets better.

```css
.carousel {
  &::scroll-button(inline-start) {
    content: "←" / "Previous card";
  }
  &::scroll-button(inline-end) {
    content: "→" / "Next card";
  }
  &::scroll-button(*):disabled {
    opacity: 0.25;
  }
}
```

These are real, focusable buttons, amazingly enough. The bit after the slash in `content` is the accessible name, so a screen reader says “Previous card” and not “leftwards arrow”. And the browser disables them on its own when there is nowhere left to scroll, which is exactly the fiddly state management that completely rules that CSS can handle for us now.

By default, a scroll button moves basically the width of the container, like one “page” of scroll distance. But because we already have `scroll-snap-stop: always` on the cards, one click lands on the next card instead. A nice little payoff from our foundation in Step 1. The buttons show up next to the scroller in the layout, which is probably not where we are going to want them here. So time to get fancy with CSS again! We’ll use anchor positioning to put them on top of the carousel’s left and right edges:

```css
.carousel {
  anchor-name: --carousel;

  &::scroll-button(*) {
    position: absolute;
    position-anchor: --carousel;
    position-area: center;
    margin-inline: 0.5rem;
  }
  &::scroll-button(inline-start) {
    justify-self: start;
  }
  &::scroll-button(inline-end) {
    justify-self: end;
  }
}
```

<BaselineStatus featureid="anchor-positioning" />

Anchor positioning is pretty new, but it has decent browser support as of this year.

Here’s where we are with buttons added:

<CodePen
  link="https://codepen.io/editor/chriscoyier/pen/01a2655f-74dd-71fa-bf09-16d2705d3c7f"
  title="Swipeable Cards: Step 2 (CSS scroll buttons)"
  :default-tab="['css','result']"
  :theme="dark"/>

If you don’t see any buttons, your browser doesn’t support `::scroll-button()` yet. Which is fine! You still have a swipeable, snapping row of cards with jump links. That’s the whole point of building it in this order.

---

## Step 3: Scroll Markers From CSS

We got the scroll buttons with fancy new CSS, and it’ll be the same story with the dots. Yes, we already have dots, but we’re going to replace our old-school jump link dots with CSS-created dots that are better.

Each card can generate a `::scroll-marker`, and the scroller collects them all into a `::scroll-marker-group` that you place before or after it:

```css
.carousel {
  scroll-marker-group: after;

  &::scroll-marker-group {
    display: flex;
    justify-content: center;
    gap: 0.75rem;
  }
}

.card::scroll-marker {
  content: "";
  width: 0.75rem;
  height: 0.75rem;
  border-radius: 50%;
  background: rgb(255 255 255 / 0.4);
}

.card::scroll-marker:target-current {
  background: white;
  scale: 1.4;
}
```

The star of the show is `:target-current`. It matches the marker for whichever card is currently in view, and it updates as you scroll, however you scroll. Swipe, click a button, press an arrow key, manually scroll… it doesn’t matter; they all work. That’s good stuff right there.

Now we have two sets of dots, though: the links in the HTML and the ones the browser generates. We keep the HTML ones as the fallback and hide them only when the fancy version is available:

```css
@supports selector(::scroll-marker) {
  .dots {
    display: none;
  }

  /* all the scroll marker styles go in here */
}
```

With buttons and markers both in place, it looks like this:

<CodePen
  link="https://codepen.io/editor/chriscoyier/pen/01a2655f-8d16-70ac-93db-d0de91fc60d1"
  title="Swipeable Cards: Step 3 (CSS scroll markers)"
  :default-tab="['css','result']"
  :theme="dark"/>

If you want to poke at all the options here (there are more than I’m covering), the Chrome team’s [<VPIcon icon="fa-brands fa-chrome"/>Carousel Configurator](https://chrome.dev/carousel-configurator/) lets you flip features on and off and shows you the CSS. Love that page.

---

## Step 4: Let the Side Cards Sit Back

I like the centered card to feel like the “active” one, with its neighbors a bit smaller and dimmer. Just a smidge of polish.

Guess what? More super modern CSS. Scroll-driven animation can do this, tied to each card’s own trip across the scroller:

```css
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .card {
      animation: sit-back linear both;
      animation-timeline: view(inline);
    }
  }
}

@keyframes sit-back {
  0%,
  100% {
    scale: 0.85;
    opacity: 0.4;
  }
  50% {
    scale: 1;
    opacity: 1;
  }
}
```

The timeline runs from the moment a card enters one side of the scroller to the moment it leaves the other. Halfway through is dead center, so that’s where the card is full size. Because it’s driven by scroll position, the cards scale *as you drag them*, which makes the whole thing feel more physical.

And it’s just a progressive enhancement, so no huge worries if it doesn’t work in any given browser, but support is decent again as of this year.

<BaselineStatus featureid="scroll-driven-animations" />

---

## Step 5: A Grab Handle for Mouse Users

On a touch screen, we’re done. On a desktop with a mouse, you have buttons, dots, the keyboard, and maybe a trackpad swipe, but you can’t *grab* a card. I thought it would be fun to grab a card so I’m not left out of the fun when on my laptop.

The catch is that click-and-drag already means something on desktop: it selects text. If the whole card were draggable, you couldn’t highlight the words on it for copy and paste and stuff, which is no good. Touch screens get around this because they have different events to work with, like a tap can activate the text selection mode.

So for non-touchscreens, each card gets a little six-dot handle at the top. Drag the handle, move the cards. Drag anywhere else, select text like normal.

The handle is an empty element at the top of each card:

```xml
<li class="card" id="card-1">
  <div class="grip" aria-hidden="true"></div>
  ...
</li>
```

It’s `aria-hidden` because it’s purely a mouse affordance. Keyboard and screen reader users already have the buttons and markers. The six dots are one tiny radial gradient, repeated three across and two down, and the whole thing only exists for devices with a hovering, precise pointer:

```css
.grip {
  display: none;
}

@media (hover: hover) and (pointer: fine) {
  .grip {
    display: block;
    position: relative;
    align-self: center;
    width: 30px;
    height: 20px;
    /* Six dots: a 10px tile with one dot in it, repeated 3 × 2 */
    background: radial-gradient(circle, currentColor 2px, transparent 2.5px) 0 0 / 10px 10px;
    cursor: grab;
    user-select: none;

    /* Bigger target than the dots themselves */
    &::after {
      content: "";
      position: absolute;
      inset: -1rem -2rem;
    }
  }
}
```

### Does the Dragging Need JavaScript?

Probably, for this fun-but-totally-optional dragging stuff. I was hoping to get away without it. Adam Argyle’s [<VPIcon icon="fas fa-globe"/>prop-for-that](https://prop-for-that.netlify.app/) is a neat library that pipes live values, like the pointer position, into CSS custom properties, so CSS can react to them. You could use that to `translate` a card around while it’s `:active`. But that moves the card visually. It doesn’t *scroll the scroller*, and scrolling is the thing all our other features hang off of: the snapping, the markers, the disabled buttons, the scroll-driven animation. There’s no CSS property for “set the scroll position to this number”. So it’s a lil bit of JavaScript. You don’t need it, but I’m at peace with it haha.

The idea is to remember where the pointer and the scroll position were when the drag started, then keep the scroll position in sync as the pointer moves:

```js
const carousel = document.querySelector(".carousel");
let drag = null;

carousel.addEventListener("pointerdown", (event) => {
  const grip = event.target.closest(".grip");
  if (!grip) return;

  // Keep getting pointer events even if the mouse leaves the grip
  grip.setPointerCapture(event.pointerId);

  drag = { x: event.clientX, scrollLeft: carousel.scrollLeft };
  carousel.classList.add("is-dragging");
});

carousel.addEventListener("pointermove", (event) => {
  if (!drag) return;
  carousel.scrollLeft = drag.scrollLeft - (event.clientX - drag.x);
});
```

While that `is-dragging` class is on, scroll snapping and smooth scrolling have to be off. Otherwise the browser fights you on every pixel, yanking the card back to a snap point while you’re trying to move it:

```css
.carousel.is-dragging {
  scroll-snap-type: none;
  scroll-behavior: auto;
  user-select: none;

  .grip {
    cursor: grabbing;
  }
}
```

When the mouse button comes up, we find the card closest to the middle, smooth scroll the rest of the way to it, and only turn snapping back on once the scroll has finished:

```js
carousel.addEventListener("pointerup", settle);
carousel.addEventListener("pointercancel", settle);

function settle() {
  if (!drag) return;
  drag = null;

  // Which card is closest to the middle?
  const middle = (el) => {
    const rect = el.getBoundingClientRect();
    return rect.left + rect.width / 2;
  };
  const target = middle(carousel);
  const distance = [...carousel.children]
    .map((card) => middle(card) - target)
    .reduce((a, b) => (Math.abs(a) < Math.abs(b) ? a : b));

  // Turn scroll snapping back on once we've arrived
  const done = () => carousel.classList.remove("is-dragging");

  if (Math.abs(distance) < 1 || !("onscrollend" in window)) {
    done();
  } else {
    carousel.addEventListener("scrollend", done, { once: true });
    carousel.scrollBy({ left: distance, behavior: "smooth" });
  }
}
```

That’s the “settles into place” feeling, recreated for the mouse. And because all we ever did was change the scroll position, everything from the earlier steps just keeps working. The right dot lights up, the buttons disable at the ends, and the side cards shrink and grow as you drag.

---

## The Final Demo

Here’s everything together. On a phone, swipe it. With a mouse, grab a card by its handle. Either can use any of the buttons available.

<CodePen
  link="https://codepen.io/editor/chriscoyier/pen/01a2655d-b106-7185-a5d4-91462e412f62"
  title="Swipeable Cards: Final (CSS carousel + draggable grip)"
  :default-tab="['css','result']"
  :theme="dark"/>

What I like about how this shook out is the layering. Every browser gets a scrolling, snapping, swipeable row of cards with working jump links. Browsers with the CSS carousel features get real buttons and markers that track the current card. Browsers with scroll-driven animations get the depth effect.

Everything is a progressive enhancement, including the JavaScript which is just a few lines for an optional nicety. It could totally fail, and it would be fine.

::: info

I jotted down this blog post idea when I worked on my [Christmas Wishlist (<VPIcon icon="fa-brands fa-codepen"/>`chriscoyier`)](https://codepen.io/editor/chriscoyier/pen/01a18e17-5040-7847-8824-c2facfc87196?panel=deployment), only that didn’t dig into it as hard as I did here, so I should probably update that to be better.

:::

```component VPCard
{
  "title": "Background Size Zooming with Scroll Driven Animations",
  "desc": "I've seen all the excitement about scroll-driven animations. I'm excited too. Animations that use scroll position as a timeline rather than a time-based",
  "link": "/blog.master.dev/background-size-zooming-with-scroll-driven-animations.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

```component VPCard
{
  "title": "Build a Scrollspy with Modern CSS: No JavaScript Needed",
  "desc": "Explore how to create a scrollspy effect using only CSS, enhancing navigation without JavaScript. Make user interfaces more dynamic!",
  "link": "/blog.master.dev/building-a-fancy-scrollspy-using-modern-css.md",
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

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "Swipeable Cards, Step by Step",
  "desc": "Start with a scrolling, snapping row of cards that works everywhere. Then we layer it up! Giving it more functionality when the browser supports (and loads) it all properly.",
  "link": "https://chanhi2000.github.io/bookshelf/blog.master.dev/swipeable-cards-step-by-step.html",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```
