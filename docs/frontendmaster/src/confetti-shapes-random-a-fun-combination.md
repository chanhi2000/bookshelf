---
lang: en-US
title: "Confetti + Shapes + random(): A Fun Combination!"
description: "Article(s) > Confetti + Shapes + random(): A Fun Combination!"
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
      content: "Article(s) > Confetti + Shapes + random(): A Fun Combination!"
    - property: og:description
      content: "Confetti + Shapes + random(): A Fun Combination!"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/blog.master.dev/confetti-shapes-random-a-fun-combination.html
prev: /programming/css/articles/README.md
date: 2026-11-27
isOriginal: false
author:
  - name: Temani Afif
    url: https://blog.master.dev/author/temaniafif/
cover: https://blog.master.dev/wp-json/social-image-generator/v1/image/12137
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
  name="Confetti + Shapes + random(): A Fun Combination!"
  desc="Mix the new random() function with offset-path shapes, sibling-index(), and sibling-count() to build CSS-only confetti explosions, full or partial, that burst on hover."
  url="https://blog.master.dev/confetti-shapes-random-a-fun-combination/"
  logo="https://blog.master.dev/favicon.ico"
  preview="https://blog.master.dev/wp-json/social-image-generator/v1/image/12137"/>

We all like confetti, right? So let’s create some fun demos with a confetti explosion. Hover over the shapes in the demo below and see the magic effect!

<CodePen
  link="https://codepen.io/editor/t_afif/pen/01a18192-1c8d-74f0-bee3-a7d27b201a43"
  title="Confetti Shape explosion (hover to explode!)"
  :default-tab="['css','result']"
  :theme="dark"/>

Cool, right? As stated in the title, it’s a combination of the new `random()` function, shape creation, and a few other modern features.

::: note

The animation doesn’t work properly in Firefox due to [<VPIcon icon="fa-brands fa-firefox"/>this bug](https://bugzilla.mozilla.org/show_bug.cgi?id=2087038).

:::

---

## The Main Configuration

Confetti means a lot of elements, so don’t be surprised if the HTML looks like this:

```xml
<div class="shape">
  <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i>
  <!-- You can add as many elements as you want -->
</div>
```

The good news is that we don’t need to know the exact number of elements. The code works with 10, 50, 100, or even 1000! But don’t go wild with the number; otherwise, your browser performance will suffer.

Then we consider the following CSS:

```css
@property --i {syntax: "<integer>";initial-value: 0;inherits: true}
@property --n {syntax: "<integer>";initial-value: 0;inherits: true}

.shape {
  --d: 18px;
  --s: ... ; /* the shape */

  position: relative;
}
.shape i {
  --i: sibling-index();
  --n: sibling-count();
}
.shape i:before,
.shape i:after {
  content: "";
  position: absolute;
  height: 5px; /* this controls the thickness */
  aspect-ratio: 1.75;
  background: color-mix(in hsl,#ef476f random(0%,100%),#ade8f4);
  offset: var(--s) calc(var(--i)*100%/var(--n));
  translate: random(-1*var(--d),var(--d)) random(-1*var(--d),var(--d));
}
```

First of all, I am going to rely on the pseudo-elements to have more visual elements. In other words, each `<i>` will produce two confetti instead of one. It allows me to rely on fewer HTML elements, but we can also do the following if we want one confetti per element:

```css
.shape {
  --d: 18px;
  --s: ... ; /* the shape */

  position: relative;
}
.shape i {
  --i: sibling-index();
  --n: sibling-count();
  position: absolute;
  height: 5px; /* this controls the thickness */
  aspect-ratio: 1.75;
  background: color-mix(in hsl,#ef476f random(0%,100%),#ade8f4);
  offset: var(--s) calc(var(--i)*100%/var(--n));
  translate: random(-1*var(--d),var(--d)) random(-1*var(--d),var(--d));
}
```

The main difference between the two snippets is that the pseudo-elements need to inherit `sibling-index()` and `sibling-count()` from the `<i>`, and to do that, I am required to register the variables using `@property`. Jake Archibald [<VPIcon icon="fas fa-globe"/>has a good write-up explaining this little quirk](https://jakearchibald.com/2026/css-custom-property-compute-time/).

Then, we make them `position: absolute`, define their size, and randomly place them within a specific shape.

```css
offset: var(--s) calc(var(--i)*100%/var(--n));
translate: random(-1*var(--d),var(--d)) random(-1*var(--d),var(--d));
```

The above two lines are the ones relevant to the trick. Let’s consider a simple shape (a circle, for example) and dissect the `offset` property:

```css
offset: circle(50%) calc(var(--i)*100%/var(--n));
```

It’s the same as:

```css
offset-path: circle(50%);
offset-distance: calc(var(--i)*100%/var(--n));
```

If, for example, we have 50 elements, then each pseudo-element will have the following value for `offset-distance` depending on its parent’s index:

```plaintext
2%, 4%, 6%, 8%, ..., 100%
```

We are placing all the elements around the circle following a uniform step.

Here is a demo with different numbers of items to better understand the trick:

::: normal-demo Untitled

```html
<div class="shape"> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i>  </div>

<div class="shape"> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> </div>

<div class="shape"> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> </div>
```

```css
@property --i {syntax: "<integer>";initial-value: 0;inherits: true}
@property --n {syntax: "<integer>";initial-value: 0;inherits: true}

.shape {
  --s: circle(50%); /* the shape */
  
  width: 200px;
  aspect-ratio: 1;
  position: relative;
  cursor: pointer;
}
.shape i {
  --i: sibling-index();
  --n: sibling-count();
}
.shape i:before,
.shape i:after {
  content: "";
  position: absolute;
  height: 5px; /* this control the thickness */
  aspect-ratio: 1.75;
  background: #ef476f;
  offset:  var(--s) calc(var(--i)*100%/var(--n));
  transition: .3s;
}


/* body { */
.code-demo-app {
  margin: 0;
  min-height: 100vh;
  display: grid;
  gap: 30px;
  grid-auto-flow: column;
  place-content: center;
  align-items: center;
  background: #fdf0d5;
}
```

:::
<!-- <CodePen
  user="t_afif"
  slug-hash="zxwZgyj/e392c1c4c31a1c29e2198b0e5652ea39"
  title="Untitled"
  :default-tab="['css','result']"
  :theme="dark"/> -->

By adding more elements, we make the step smaller until they overlap, creating the illusion of a continuous shape!

Then, we add the `random()` part using `translate`:

```css
translate: random(-1*var(--d),var(--d)) random(-1*var(--d),var(--d));
```

All the elements are now scrambled:

::: normal-demo Untitled

```html
<div class="shape"> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i>  </div>

<div class="shape"> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> </div>

<div class="shape"> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> </div>
```

```css
@property --i {syntax: "<integer>";initial-value: 0;inherits: true}
@property --n {syntax: "<integer>";initial-value: 0;inherits: true}

.shape {
  --d: 10px; /* control the explosion distance */
  --s: circle(50%); /* the shape */
  
  width: 200px;
  aspect-ratio: 1;
  position: relative;
  cursor: pointer;
}
.shape i {
  --i: sibling-index();
  --n: sibling-count();
}
.shape i:before,
.shape i:after {
  content: "";
  position: absolute;
  height: 5px; /* this control the thickness */
  aspect-ratio: 1.75;
  background: #ef476f;
  offset:  var(--s) calc(var(--i)*100%/var(--n));
  translate: random(-1*var(--d),var(--d)) random(-1*var(--d),var(--d));
  transition: .3s;
}

/* body { */
.code-demo-app {
  margin: 0;
  min-height: 100vh;
  display: grid;
  gap: 30px;
  grid-auto-flow: column;
  place-content: center;
  align-items: center;
  background: #fdf0d5;
}
```

:::
<!-- <CodePen
  user="t_afif"
  slug-hash="yybbBBP"
  title="Untitled"
  :default-tab="['css','result']"
  :theme="dark"/> -->

We `random()`-ize the color as well, and we get our multi-color confetti!

```css
background: color-mix(in hsl,#ef476f random(0%,100%),#ade8f4);
```

::: normal-demo Untitled

```html
<div class="shape"> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i>  </div>

<div class="shape"> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> </div>

<div class="shape"> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> <i></i> </div>
```

```css
@property --i {syntax: "<integer>";initial-value: 0;inherits: true}
@property --n {syntax: "<integer>";initial-value: 0;inherits: true}

.shape {
  --d: 10px; /* control the explosion distance */
  --s: circle(50%); /* the shape */
  
  width: 200px;
  aspect-ratio: 1;
  position: relative;
  cursor: pointer;
}
.shape i {
  --i: sibling-index();
  --n: sibling-count();
}
.shape i:before,
.shape i:after {
  content: "";
  position: absolute;
  height: 5px; /* this control the thickness */
  aspect-ratio: 1.75;
  background: #ef476f;
  offset:  var(--s) calc(var(--i)*100%/var(--n));
  translate: random(-1*var(--d),var(--d)) random(-1*var(--d),var(--d));
  background: color-mix(in hsl,#ef476f random(0%,100%),#ade8f4);
  transition: .3s;
}

/* body { */
.code-demo-app {
  margin: 0;
  min-height: 100vh;
  display: grid;
  gap: 30px;
  grid-auto-flow: column;
  place-content: center;
  align-items: center;
  background: #fdf0d5;
}

@supports (-moz-appearance: none) {
@property --_r {syntax: "<percentage>";initial-value: 0%;inherits: true}
  .shape i:before,
  .shape i:after {
    --_r: random(0%,100%);
    background: color-mix(in hsl,#ef476f var(--_r),#ade8f4);
  }
}
```

:::
<!-- <CodePen
  link="https://codepen.io/editor/t_afif/pen/01a1fdf3-5f75-7ada-bf2e-7ccd94d60175/ada634b0ae40c92c5839362061f1bc56"
  title="Untitled"
  :default-tab="['css','result']"
  :theme="dark"/> -->

To get the hover effect, we make the translate distance equal to `0px` initially, and all the elements should start with the same color:

```css
.shape:not(:hover) {
  --d: 0px;
}
.shape:not(:hover) i:before,
.shape:not(:hover) i:after {
  background: #ef476f;
}
```

Now pick your favorite shape instead of the circle, and you get a nice confetti shape explosion.

<CodePen
  link="https://codepen.io/editor/t_afif/pen/01a18192-1c8d-74f0-bee3-a7d27b201a43"
  title="Confetti Shape explosion (hover to explode!)"
  :default-tab="['css','result']"
  :theme="dark"/>

Do you have an SVG shape you want to use? No problem! Use [<VPIcon icon="fas fa-globe"/>my SVG-to-CSS converter](https://css-generators.com/svg-to-css/) to get a `shape()` value, and you are done:

<CodePen
  link="https://codepen.io/editor/t_afif/pen/01a181b3-4c14-7bd8-a257-bcbf44c87ce2"
  title="Codepen and CSS Tricks confetti explosion!"
  :default-tab="['css','result']"
  :theme="dark"/>

We can see some weird artifacts, but the effect is still pretty cool and easy to implement.

---

## Partial Explosion

A full-shape explosion is fun, but what about a partial explosion? Well, I like to challenge myself with tricky effects, so let’s do it.

In the demo below, the shapes are partially exploded, and if you hover over them, you get a nice animation effect.

<CodePen
  link="https://codepen.io/editor/t_afif/pen/01a1b334-1939-715b-bd9c-a37737b49520"
  title="Partial confetti explosion"
  :default-tab="['css','result']"
  :theme="dark"/>

Instead of applying the same translation to all the elements, we are going to control how far each element can translate by introducing two new variables.

In the main technique, we used `offset-distance: calc(var(--i)*100%/var(--n))` to place the elements on the shape. The values are within the range `[0% 100%]`. If we omit the `100%` from the formula, we get the range `[0 1]`.

To better understand, let’s consider a straight line as our shape.

![A red horizontal line running from 0 on the left to 1 on the right. A dashed marker labeled P sits right of center, with two vertical bars on either side of it marking a range; an arrow labeled R spans from the left bar to P.](https://i0.wp.com/blog.master.dev/wp-content/uploads/2026/11/confetti-partial-range.png?resize=1035%2C247&quality=80&ssl=1)

The red line illustrates our shape, and the placement of each element on that shape depends on the value of `i/n`. We go from left (`0`) to right (`1`). `p` and `r` are the new variables that define a new range within `[0 1]`: `[p - r p + r]`. `p` is the center of the range, and `r` defines its size.

Elements outside that range get no translation, and elements inside that range get a translation. Here is the same figure with the translation.

![The same 0-to-1 line with the P marker and R range. Outside the range the line stays solid, but inside it the line breaks into scattered confetti pieces, scattered most near P and less toward the range edges.](https://i0.wp.com/blog.master.dev/wp-content/uploads/2026/11/confetti-partial-range-translated.png?resize=1086%2C287&quality=80&ssl=1)

See that? We don’t simply apply a translation within that range. We apply it progressively from the extremities to the center, creating a continuous effect instead of an abrupt one. Then, all we have to do is adjust the new variables. `r` controls the size of the range (how many elements), and `p` controls the position of the range (where the partial explosion is happening).

We translate this logic into CSS:

```css
.shape {
  --d: 25px; /* control the explosion distance */
  --s: ...; /* the shape */
  /* control the explosion range */
  --p: 0.5;
  --r: .2;
}
.shape i {
  --i: sibling-index();
  --n: sibling-count();
}
.shape i:before,
.shape i:after {
  content: "";
  position: absolute;
  height: 5px; /* this controls the thickness */
  aspect-ratio: 1.75;
  --_p: max(0,min(abs(var(--i)/var(--n) - mod(var(--p),1)),1 - abs(var(--i)/var(--n) - mod(var(--p),1)))/(-1*var(--r)) + 1);
  background: color-mix(in hsl,#ade8f4 calc(random(0%,100%)*var(--_p)),#ef476f);
  translate:
      random(-1*var(--_p)*var(--d),var(--_p)*var(--d))
      random(-1*var(--_p)*var(--d),var(--_p)*var(--d));
  offset: var(--s) calc(var(--i)*100%/var(--n));
}
```

I will skip the boring math explanation, but the main idea is to end up with an internal variable, `--_p`, that has a value in the range `[0 1]`. And as you can see, that variable is a multiplier of the translate value as well as the `random()` inside the `color-mix()`.

Then we animate the `--p` variable to create the hover effect:

```css
.shape:hover {
  --p: 1.5;
}
```

::: note

But why is `--p` outside the range `[0 1]`?

:::

In the formula, you will notice the use of `mod(var(--p),1)`, which means that whatever value you use, it always wraps back into the range `[0 1]`. So `1.5` is the same as `0.5`, which lets me get a full rotation of the effect. It’s like rotating from `45deg` to `405deg`: two different values for the same position.

<CodePen
  link="https://codepen.io/editor/t_afif/pen/01a1b334-1939-715b-bd9c-a37737b49520"
  title="Partial confetti explosion"
  :default-tab="['css','result']"
  :theme="dark"/>

---

## Conclusion

That’s it! A fun CSS experiment using the new `random()` function and another opportunity to remind you about the modern features that let us create these effects easily. If you have a cool CSS-only confetti effect based on my technique or another one, share it in the comments.

I will end with some fancy confetti buttons:

<CodePen
  link="https://codepen.io/editor/t_afif/pen/01a1d449-03ce-7b53-94f8-2defa8b7a08f"
  title="Confetti Buttons"
  :default-tab="['css','result']"
  :theme="dark"/>

<CodePen
  link="https://codepen.io/editor/t_afif/pen/01a1d48a-777f-78b7-9304-9fec19b141ed"
  title="Confetti Buttons II"
  :default-tab="['css','result']"
  :theme="dark"/>

```component VPCard
{
  "title": "How to Create a CSS-only Elastic Text Effect",
  "desc": "What can we say except BOINNNGGG BOINNGGGGGG. ",
  "link": "/blog.master.dev/how-to-create-a-css-only-elastic-text-effect.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

```component VPCard
{
  "title": "Infinite Marquee Animation using Modern CSS",
  "desc": "A row of logos that animate forever perfectly and don't have any duplicated HTML or JavaScript at all is quite a trick. Thanks modern CSS! ",
  "link": "/blog.master.dev/infinite-marquee-animation-using-modern-css.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

```component VPCard
{
  "title": "Staggered Animation with CSS sibling-* Functions",
  "desc": "The new CSS sibling-index() (and -count()) functions are perfect for staggered timing affects. This goes a little step further staggering both before and after a selected element.",
  "link": "/blog.master.dev/staggered-animation-with-css-sibling-functions.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "Confetti + Shapes + random(): A Fun Combination!",
  "desc": "Mix the new random() function with offset-path shapes, sibling-index(), and sibling-count() to build CSS-only confetti explosions, full or partial, that burst on hover.",
  "link": "https://chanhi2000.github.io/bookshelf/blog.master.dev/confetti-shapes-random-a-fun-combination.html",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```
