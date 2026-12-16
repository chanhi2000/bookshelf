---
lang: en-US
title: "Creating Diagrams and Graphs Using Modern CSS"
description: "Article(s) > Creating Diagrams and Graphs Using Modern CSS"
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
      content: "Article(s) > Creating Diagrams and Graphs Using Modern CSS"
    - property: og:description
      content: "Creating Diagrams and Graphs Using Modern CSS"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/blog.master.dev/creating-diagrams-and-graphs-using-modern-css.html
prev: /programming/css/articles/README.md
date: 2026-11-11
isOriginal: false
author:
  - name: Temani Afif
    url: https://blog.master.dev/author/temaniafif/
cover: https://blog.master.dev/wp-json/social-image-generator/v1/image/11833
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
  name="Creating Diagrams and Graphs Using Modern CSS"
  desc="The final part of the connectors series: dynamic connections that pick the closest sides, static connections that always leave from the same edge, and some bendy, zig-zag, and spring connectors, all built with anchor positioning, border-shape, shape(), and if()."
  url="https://blog.master.dev/creating-diagrams-and-graphs-using-modern-css/"
  logo="https://blog.master.dev/favicon.ico"
  preview="https://blog.master.dev/wp-json/social-image-generator/v1/image/11833"/>

After two detailed articles (that I hope you read!), we have a great technique to connect two elements with a line you can shape using `border-shape` and `shape()`.

In this article, we will explore more types of connections commonly used to create graphs and diagrams. Of course, we can’t cover them all, but the technique is generic, so if you understand it well, you can easily tweak the code to create your own connections.

::: info Article Series

```component VPCard
{
  "title": "Two Circles, One Arrow, and Anchor Positioning",
  "desc": "Drawing an line with arrows pointing to the center of two arbitrary elements measuring and displaying the distance between them doesn't seem like it would be possible in CSS alone... but... ",
  "link": "/blog.master.dev/two-circles-one-arrow-and-anchor-positioning.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

```component VPCard
{
  "title": "Mastering CSS Shapes with border-shape for Dynamic Designs",
  "desc": "Explore dynamic CSS connections with border-shape in this tutorial, enhancing your designs with stylish curves and interactive shapes.",
  "link": "/blog.master.dev/two-circles-one-connection-and-border-shape.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

```component VPCard
{
  "title": "Creating Diagrams and Graphs Using Modern CSS",
  "desc": "The final part of the connectors series: dynamic connections that pick the closest sides, static connections that always leave from the same edge, and some bendy, zig-zag, and spring connectors, all built with anchor positioning, border-shape, shape(), and if().",
  "link": "/blog.master.dev/creating-diagrams-and-graphs-using-modern-css.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

:::

Before we start, let me remind you that the goal is not to invent a new or better way to create graphs with CSS. This remains an experiment to explore modern features and create things that were impossible (or very difficult) to achieve using only CSS. This can also serve as proof of concept that it’s indeed possible using CSS. If so, it can lead to a better, more intuitive implementation.

Enough talking, let’s start!

::: note

At the time of writing, only Chrome and Edge fully support the features we’ll use.

:::

---

## Dynamic Connection

The first connection type adjusts based on the element position and shapes. It’s similar to what we did in the previous articles, but this time we are not only connecting the centers, but we are also considering the sides.

Let’s start with a demo:

<CodePen
  user="anon"
  slug-hash="emgBWGg"
  title="Dynamic node connection (drag the elements)"
  :default-tab="['css','result']"
  :theme="dark"/>

If you drag the elements around, you will notice the connection considers the closest sides to connect both elements, and if they get too close, it connects their centers. A dynamic connection!

If you look closely, you’ll notice we have four different positions, and therefore four different shapes (one curved line and three straight lines).

![Four pairs of teal and orange rounded squares, each pair connected by a line: one S-shaped curve from side to side, and three straight lines connecting the closest sides or centers depending on how the squares are positioned.](https://i0.wp.com/blog.master.dev/wp-content/uploads/2026/11/dynamic-connection-four-shapes.png?resize=876%2C477&quality=80&ssl=1)

::: note

Did you forget a few cases? There are more positions!

:::

Yes, but don’t forget the anchor position configuration. We have four regions where only one is visible at a time, and they are all symmetric, so the scale transformation gives us the remaining ones. If this last sentence sounds strange, go back to [**the first article**](/blog.master.dev/two-circles-one-arrow-and-anchor-positioning.md) to refresh your memory.

The shape is identical to the one we used in the previous article, same as the `border-shape` code.

```css
.link *:before {
  border-shape: if(
    style(condition_1): 
      shape(from ?? ??,curve to 50% 50% with ?? ??,smooth to ?? ??);
    style(condition_2): 
      shape(from ?? ??,curve to 50% 50% with ?? ??,smooth to ?? ??);
    style(condition_3): 
      shape(from ?? ??,curve to 50% 50% with ?? ??,smooth to ?? ??);
    else: 
      shape(from ?? ??,curve to 50% 50% with ?? ??,smooth to ?? ??))
    padding-box;
}
```

So far, nothing has changed compared to the previous article. We moved from two shapes to four, so we need three conditions instead of one.

Let’s start with the first condition: when both elements are close, draw a line from the center of the first element to the center of the second one. Said differently, when their distance is smaller than a specified value, we draw a line from the top-left corner to the bottom-right corner of the pseudo-element.

```css
style((hypot(100cqw,100cqh) < 200px)): 
      shape(from 0 0,curve to 50% 50% with 50% 50%,smooth to 100% 100%);
```

The `shape()` value should be clear, and if you are wondering about `hypot()`, it’s the hypotenuse math function. It calculates the diagonal of the pseudo-element, which is the distance between the centers of the two circles.

Let’s move to the second condition: when the vertical distance between the elements is smaller than a specified value, we link the right and left edges.

```css
style(100cqh < 200px): 
      shape(from 60px 0,curve to 50% 50% with 50% 50%,smooth to calc(100% - 60px) 100%);
```

See that? I simply adjusted two values compared to the previous shape. That `60px` is half the element size. It’s defined as a variable in the demo, and yes, it’s a little drawback for this type of connection since the element size needs to be known.

I suppose you got the idea, so here is the full code:

```css
.link *:before {
  border-shape: if(
    style((hypot(100cqw,100cqh) < 200px)): 
      shape(from 0 0,curve to 50% 50% with 50% 50%,smooth to 100% 100%);
    style((100cqh < 200px) and (100cqh < 100cqw)): 
      shape(from 60px 0,curve to 50% 50% with 50% 50%,smooth to calc(100% - 60px) 100%);
    style((100cqw < 250px) and (100cqh > 100cqw)): 
      shape(from 0 60px,curve to 50% 50% with 50% 50%,smooth to 100% calc(100% - 60px));
    else: 
      shape(from 60px 0,curve to 50% 50% with 200px 0,smooth to calc(100% - 60px) 100%))
    padding-box;
}
```

I am adding an extra rule for the second and third conditions to illustrate that we can use `and`/`or` to create precise conditions. In this case, I want to avoid some edge cases where the connection didn’t look good to me.

![A teal square above and slightly left of an orange square, connected by a short, nearly vertical straight line between their closest edges.](https://i0.wp.com/blog.master.dev/wp-content/uploads/2026/11/conditions-and-or-edge-cases.png?resize=401%2C369&quality=80&ssl=1)

For the extremities, it’s exactly the same logic. We keep the same `if()` structure, and we update the `shape()` values. For this reason, I wrote the following code in the demo:

```css
.link *:before,
.link *:after {
  border-shape: if(
    style((hypot(100cqw,100cqh) < 200px)): 
      var(--shape1);
    style((100cqh < 200px) and (100cqh < 100cqw)): 
      var(--shape2);
    style((100cqw < 250px) and (100cqh > 100cqw)): 
      var(--shape3);
    else: 
      var(--shape4))
    padding-box;
}
```

Then, each pseudo-element defines its own shapes.

If you are wondering about the logic behind the specified values, the conditions, their numbers, etc., the answer is: there is no logic. It’s a matter of personal choices. As I said in the introduction, it’s a generic technique. I simply built on what we learned in the previous article to create a more complex-looking connection.

Give it a try! Pick up a pen and paper, draw the connection, and try to code it. Start with one shape, then think about the different conditions and how you want to update it. Don’t be shy; it’s a fun exercise. Do it before moving to the next section because we are increasing the difficulty a bit.

Let’s not forget that we can add as many elements as we want to create a fancy graph!

![A graph of six colored nodes labeled A through F connected by curved and straight gray lines, forming a flowchart-like diagram.](https://i0.wp.com/blog.master.dev/wp-content/uploads/2026/11/dynamic-connection-graph.png?resize=935%2C667&quality=80&ssl=1)

<CodePen
  user="anon"
  slug-hash="emgBWeg"
  title="CSS-only diagram with dynamic connections"
  :default-tab="['css','result']"
  :theme="dark"/>

---

## Static Connection

Let’s try another type of connection. I am calling this static because the idea is to keep a line connected to the same sides, regardless of the element positions.

Here is a demo to better understand:

<CodePen
  user="anon"
  slug-hash="myWEJmm"
  title="left-to-right connection"
  :default-tab="['css','result']"
  :theme="dark"/>

See that? We have a right-to-left connection, and the good news is that this type of connection doesn’t require us to know the element size, but we lose the symmetry.

![Four pairs of teal and orange rectangles in different positions, each connected from the right side of the teal one to the left side of the orange one, with the line curving or looping around as needed.](https://i0.wp.com/blog.master.dev/wp-content/uploads/2026/11/static-connection-right-to-left.png?resize=1151%2C346&quality=80&ssl=1)

::: note

What symmetry? I don’t get it.

:::

Here is a better figure showing the four different regions (explained in the first article) and the shape in each one of them:

![Four diagrams labeled A, B, C, and D, each showing a teal square and an orange square at opposite corners of a thin rectangle, connected by a right-to-left curved line whose shape differs between the left and right columns.](https://i0.wp.com/blog.master.dev/wp-content/uploads/2026/11/static-connection-four-regions.png?resize=711%2C604&quality=80&ssl=1)

A and C are still symmetric (as are B and D), but A and B are no longer symmetric (same for C and D). This means we need a different strategy than simply working on one position and flipping it to get the others.

To do this, I will update the anchor position configuration. A slightly different one, better suited to this case.

We update the following:

```css
.link > * {
  position: absolute;
  --_x: calc(anchor(--c1 inside) + anchor-size(--c1)/2);
  --_y: calc(anchor(--c2 inside) + anchor-size(--c2)/2);
}

.link :is(a,b) {top:  var(--_x); bottom: var(--_y);}
.link :is(a,c) {left: var(--_x); right:  var(--_y);}
.link :is(c,d) {top:  var(--_y); bottom: var(--_x);}
.link :is(b,d) {left: var(--_y); right:  var(--_x);}

.link b {scale: -1  1} 
.link c {scale:  1 -1} 
.link d {scale: -1 -1} 
```

We replace it with this:

```css
.link > * {
  position: absolute;
  --_x: calc(anchor(var(--x) inside) + anchor-size(var(--x))/2);
  --_y: calc(anchor(var(--y) inside) + anchor-size(var(--y))/2);
  container-type: size;
}
.link :is(a,b) {top:  var(--_x); bottom: var(--_y)}
.link :is(a,c) {left: anchor(var(--x) outside); right: anchor(var(--y) outside)}
.link :is(c,d) {top:  var(--_y); bottom: var(--_x)}
.link :is(b,d) {left: anchor(var(--y) inside); right: anchor(var(--x) inside)}

.link :is(c,d) {scale:  1 -1}
```

The top and bottom values stay the same, but the left and right ones are updated. And only C and D need the scale for horizontal symmetry with A and B.

Drag the elements in the demo below to understand the different regions. (You can compare it with [the demo (<VPIcon icon="fa-brands fa-codepen"/>`t_afif`)](https://codepen.io/t_afif/pen/LERWyvX/e943ba53f15ff9dd70c149a6bce0cac0) of the first article.)

::: normal-demo Untitled

```html
<div class="box" name="--a" ></div>
<div class="box" name="--b" ></div>

<div class="link" x="--a" y="--b">
  <a ></a>
  <b></b>
  <c></c>
  <d></d>
</div>
```

```css
.link {
  --b: 10px; /* line thickness */
  --d: 150px; /* control the curvature */
  pointer-events: none;
  --x: attr(x type(<custom-ident>));
  --y: attr(y type(<custom-ident>));
}

.link > * {
  position: absolute;
  --_x: calc(anchor(var(--x) inside) + anchor-size(var(--x))/2 - .1px);
  --_y: calc(anchor(var(--y) inside) + anchor-size(var(--y))/2);
  container-type: size;
  opacity: .5;
}

.link :is(a,b) {top:  var(--_x); bottom: var(--_y)}
.link :is(a,c) {left: anchor(var(--x) outside); right: anchor(var(--y) outside)}
.link :is(c,d) {top:  var(--_y); bottom: var(--_x)}
.link :is(b,d) {left: anchor(var(--y) inside); right: anchor(var(--x) inside)}

.link a {background: red;}
.link b {background: green;}
.link c {background: blue;}
.link d {background: #000;}

.link :is(c,d) {scale:  1 -1}

.box {
  position: absolute;
  left: 10%;
  top: 10%;
  width: 120px;
  aspect-ratio: 1;
  background: #45ADA8;
  border-radius: 15px;
  anchor-name: attr(name type(<custom-ident>));
}
.box + .box {
  background-color: #FA6900;
  width: 150px;
  aspect-ratio: 1.2;
  left: 72%;
  top: 40%;
}

/* body { */
.code-demo-app {
  margin: 0;
  min-height: 40vh;
  display: grid;
  grid-auto-flow: column;
  place-content: center;
  align-items: center;
  background: white;
}
```

```js
const A = document.querySelectorAll('.box');
let D = [];
let O = [[]];

for(let i = 0;i<A.length;i++) {
  D[i] = 0;O[i] = [];
  A[i].addEventListener('mousedown', (e) => {
    D[i] = 1;
    const rect = e.target.getBoundingClientRect();
    O[i][0] = e.clientX - rect.left;
    O[i][1] = e.clientY - rect.top;
  });
}

document.addEventListener('mousemove', (e) => {
  for(let i = 0;i<A.length;i++) {
    if(D[i]) {
      A[i].style.left = (e.clientX - O[i][0]) + 'px';
      A[i].style.top = (e.clientY - O[i][1]) + 'px';
    }
  }
});

document.addEventListener('mouseup', () => {
  for(let i = 0;i<A.length;i++) {D[i] = 0;}
});
```

:::
<!-- <CodePen
  link="https://codepen.io/editor/t_afif/pen/01a18c52-45b6-76a2-afc8-5eefb40b3d1b/70a2bec732e986a14d815871b87e301c"
  title="Untitled"
  :default-tab="['css','result']"
  :theme="dark"/> -->

Whatever the anchor position configuration, the important requirement is that we always have one visible region at a time. The other requirement when creating the shapes is the continuity between the regions.

Continuity? What?!

If we forget the implementation and play with different demos, it looks like we have a unique connection linking both elements. In reality, we have four, but thanks to the “continuity” effect, the illusion is perfect.

Here is the previous example where I am using different colors:

::: normal-demo Untitled

```html
<div class="box" name="--a" ></div>
<div class="box" name="--b" ></div>

<div class="link" x="--a" y="--b">
  <a></a>
  <b></b>
  <c></c>
  <d></d>
</div>
```

```css
.link {
  --b: 10px; /* line thickness */
  --s: 60px; /* the box sizes */
  --d: 150px; /* control the curvature of the line */
  pointer-events: none;
  --x: attr(x type(<custom-ident>));
  --y: attr(y type(<custom-ident>));
}

.link * {
  position: absolute;
  --_x: calc(anchor(var(--x) inside) + anchor-size(var(--x))/2 - .1px);
  --_y: calc(anchor(var(--y) inside) + anchor-size(var(--y))/2);
  container-type: size;
}
.link :is(a,b) {top:  var(--_x); bottom: var(--_y)}
.link :is(a,c) {left: var(--_x); right:  var(--_y)}
.link :is(c,d) {top:  var(--_y); bottom: var(--_x)}
.link :is(b,d) {left: var(--_y); right:  var(--_x)}

.link *:before,
.link *:after {
  content: "";
  position: absolute;
  inset: calc(-1*var(--b));
  border: var(--b) solid;
  display: if(style(calc(sign(1cqw)*sign(1cqh)) = 0):none);
  transition: .3s linear;
}
/* control when each shape is visible based on the distance between the boxes */
.link *:before,
.link *:after {
  border-shape: if(
    style((hypot(100cqw,100cqh) < 200px)): 
      var(--shape1);
    style((100cqh < 200px) and (100cqh < 100cqw)): 
      var(--shape2);
    style((100cqw < 250px) and (100cqh > 100cqw)): 
      var(--shape3);
    else: 
      var(--shape4))
    padding-box;
}
/* the shapes of the lines */
.link *:before {
  --shape1: shape(from 0 0,curve to 50% 50% with 50% 50%,smooth to 100% 100%);
  --shape2: shape(from var(--s) 0,curve to 50% 50% with 50% 50%,smooth to calc(100% - var(--s)) 100%);
  --shape3: shape(from 0 var(--s),curve to 50% 50% with 50% 50%,smooth to 100% calc(100% - var(--s)));
  --shape4: shape(from var(--s) 0,curve to 50% 50% with calc(var(--s) + var(--d)) 0,smooth to calc(100% - var(--s)) 100%);
}
/* the shapes of the dots */
.link *:after {
  --shape1: shape(from calc(var(--b)/2) 0,arc by 0 .1px of calc(var(--b)/2) large,
          move to calc(100% + var(--b)/2) 100%,arc by 0 .1px of calc(var(--b)/2) large);
  --shape2: shape(from calc(var(--s) + var(--b)/2) 0,arc by 0 .1px of calc(var(--b)/2) large,
          move to calc(100% - var(--s) + var(--b)/2) 100%,arc by 0 .1px of calc(var(--b)/2) large);
  --shape3: shape(from calc(var(--b)/2) var(--s),arc by 0 .1px of calc(var(--b)/2) large,
          move to calc(100% + var(--b)/2) calc(100% - var(--s)),arc by 0 .1px of calc(var(--b)/2) large);
  --shape4: shape(from calc(var(--s) + var(--b)/2) 0,arc by 0 .1px of calc(var(--b)/2) large,
          move to calc(100% - var(--s) + var(--b)/2) 100%,arc by 0 .1px of calc(var(--b)/2) large);
}

.link b {scale: -1  1;color: red;}
.link c {scale:  1 -1;color: lightblue;}
.link d {scale: -1 -1;color: green;}

.box {
  position: absolute;
  left: 10%;
  top: 10%;
  width: 120px;
  aspect-ratio: 1;
  background: #45ADA8;
  border-radius: 15px;
  anchor-name: attr(name type(<custom-ident>));
}
.box + .box {
  background-color: #FA6900;
  left: 72%;
  top: 70%;
}

/* body { */
.code-demo-app {
  margin: 0;
  min-height: 50vh;
  display: grid;
  grid-auto-flow: column;
  place-content: center;
  align-items: center;
  background: white;
}
```

```js
const A = document.querySelectorAll('.box');
let D = [];
let O = [[]];

for(let i = 0;i<A.length;i++) {
  D[i] = 0;O[i] = [];
  A[i].addEventListener('mousedown', (e) => {
    D[i] = 1;
    const rect = e.target.getBoundingClientRect();
    O[i][0] = e.clientX - rect.left;
    O[i][1] = e.clientY - rect.top;
  });
}

document.addEventListener('mousemove', (e) => {
  for(let i = 0;i<A.length;i++) {
    if(D[i]) {
      A[i].style.left = (e.clientX - O[i][0]) + 'px';
      A[i].style.top = (e.clientY - O[i][1]) + 'px';
    }
  }
});

document.addEventListener('mouseup', () => {
  for(let i = 0;i<A.length;i++) {D[i] = 0;}
});
```

:::

<!-- <CodePen
  link="https://codepen.io/editor/t_afif/pen/01a18c61-c4fd-7763-b9c6-2579f96d6cb3/167d5c9edf910aa137e067bf230dad7a"
  title="Untitled"
  :default-tab="['css','result']"
  :theme="dark"/> -->

You can clearly see we have four different connections, but when moving from one to another, they share the same position/shape to create the continuity effect, making it look like it’s one. That’s why I always chose a straight line for the switch because it’s the easiest option.

For this new connection, we need to have continuity between two curved lines!

```css
.link :is(a,c):before {
  border-shape: shape(from 0   0,curve to 50% 50% with 150px 0,smooth to 100% 100%) padding-box;
}
.link :is(b,d):before {
  border-shape: shape(from 100% 0,curve to 50% 50% with calc(100% + 150px) 0,smooth to 0   100%) padding-box;
}
```

A and C still share the same shape (and B and D do too).

::: normal-demo Untitled

```html
<div class="box" name="--a" ></div>
<div class="box" name="--b" ></div>

<div class="link" x="--a" y="--b">
  <a ></a>
  <b></b>
  <c></c>
  <d></d>
</div>
```

```css
.link {
  --b: 10px; /* line thickness */
  --d: 150px; /* control the curvature */
  pointer-events: none;
  --x: attr(x type(<custom-ident>));
  --y: attr(y type(<custom-ident>));
}

.link > * {
  position: absolute;
  --_x: calc(anchor(var(--x) inside) + anchor-size(var(--x))/2 - .1px);
  --_y: calc(anchor(var(--y) inside) + anchor-size(var(--y))/2);
  container-type: size;
  opacity: .8;
}
.link :is(a,b) {top:  var(--_x); bottom: var(--_y)}
.link :is(a,c) {left: anchor(var(--x) outside); right: anchor(var(--y) outside)}
.link :is(c,d) {top:  var(--_y); bottom: var(--_x)}
.link :is(b,d) {left: anchor(var(--y) inside); right: anchor(var(--x) inside)}

.link *:before {
  content: "";
  position: absolute;
  inset: calc(-1*var(--b));
  border: var(--b) solid #556270;
  display: if(style(calc(sign(1cqw)*sign(1cqh)) = 0):none);
  transition: .3s linear;
}
.link :is(a,c):before {
  border-shape: shape(from 0   0,curve to 50% 50% with 150px 0,smooth to 100% 100%) padding-box;
  border-color: grey;
}
.link :is(b,d):before {
  border-shape: shape(from 100% 0,curve to 50% 50% with calc(100% + 150px) 0,smooth to 0   100%) padding-box;
  border-color: purple;
}
.link a {background: red;}
.link b {background: green;}
.link c {background: blue;}
.link d {background: #000;}

.link :is(c,d) {scale:  1 -1}

.box {
  position: absolute;
  left: 10%;
  top: 10%;
  width: 120px;
  aspect-ratio: 1;
  background: #45ADA8;
  border-radius: 15px;
  anchor-name: attr(name type(<custom-ident>));
}
.box + .box {
  background-color: #FA6900;
  width: 150px;
  aspect-ratio: 1.2;
  left: 72%;
  top: 40%;
}

/* body { */
.code-demo-app {
  margin: 0;
  min-height: 40vh;
  display: grid;
  grid-auto-flow: column;
  place-content: center;
  align-items: center;
  background: white;
}
```

```js
const A = document.querySelectorAll('.box');
let D = [];
let O = [[]];

for(let i = 0;i<A.length;i++) {
  D[i] = 0;O[i] = [];
  A[i].addEventListener('mousedown', (e) => {
    D[i] = 1;
    const rect = e.target.getBoundingClientRect();
    O[i][0] = e.clientX - rect.left;
    O[i][1] = e.clientY - rect.top;
  });
}

document.addEventListener('mousemove', (e) => {
  for(let i = 0;i<A.length;i++) {
    if(D[i]) {
      A[i].style.left = (e.clientX - O[i][0]) + 'px';
      A[i].style.top = (e.clientY - O[i][1]) + 'px';
    }
  }
});

document.addEventListener('mouseup', () => {
  for(let i = 0;i<A.length;i++) {D[i] = 0;}
});
```

:::
<!-- <CodePen
  link="https://codepen.io/editor/t_afif/pen/01a18c98-e317-7848-8d8f-8ad6ad2c94f3/7c67a943ac79f71c7f3d1c55471a045b"
  title="Untitled"
  :default-tab="['css','result']"
  :theme="dark"/> -->

See that? The illusion is perfect! The moment we switch between A and B, the curve is the same in both areas.

Let’s add a condition to make the line straight when the vertical distance is small:

```css
.link *:before {
  border-shape: shape(from 0 0,curve to 50% 50% with if(style(100cqh < 100px): 0;else: 150px;) 0,smooth to 100% 100%) padding-box;
}
.link :is(b,d):before {
  border-shape: shape(from 100% 0,curve to 50% 50% with if(style(100cqh < 100px): 100%;else: calc(100% + 150px);) 0,smooth to 0 100%) padding-box;
}
```

What? `if()` inside `shape()`?!

Yes, we can do that. The whole `if()` block will resolve to a value, so you can place it wherever you want as long as the returned value is valid there. Since I only want to update one value, putting an `if()` inside `shape()` is more interesting and requires less code than putting two `shape()` values inside `if()`.

Here is the full demo again.

<CodePen
  user="anon"
  slug-hash="myWEJmm"
  title="left-to-right connection"
  :default-tab="['css','result']"
  :theme="dark"/>

And that’s only one of 10 different cases! Yes, we can have all the possible connections.

Left-to-left:

<CodePen
  user="anon"
  slug-hash="EaWyjXY"
  title="Left-to-left connection"
  :default-tab="['css','result']"
  :theme="dark"/>

Right-to-right:

<CodePen
  user="anon"
  slug-hash="myWEJwm"
  title="right-to-right connection"
  :default-tab="['css','result']"
  :theme="dark"/>

Bottom-to-left (or left-to-bottom):

<CodePen
  user="anon"
  slug-hash="rayqZdq"
  title="top-to-left connection"
  :default-tab="['css','result']"
  :theme="dark"/>

Bottom-to-top (or top-to-bottom):

<CodePen
  user="anon"
  slug-hash="VYpEGyw"
  title="top-to-bottom connection"
  :default-tab="['css','result']"
  :theme="dark"/>

And so on.

Can you do the remaining ones? Take this as homework. Study the demos I shared, then try a new one. The logic is always the same. Start by identifying a suitable anchor position configuration based on potential symmetry. Then draw the shape, keeping the continuity effect in mind.

And of course, it’s even more interesting if you combine different connections into one graph.

![Four colored rectangles labeled A, B, C, and D connected in a loop by curved gray lines that leave from and arrive at different sides of each block.](https://i0.wp.com/blog.master.dev/wp-content/uploads/2026/11/combined-connections-graph.png?resize=886%2C484&quality=80&ssl=1)

<CodePen
  user="anon"
  slug-hash="MYpewWq"
  title="CSS-only diagram with dynamic connections II"
  :default-tab="['css','result']"
  :theme="dark"/>

---

## Want More?

Now that we have seen the potential of this technique, let’s push it a bit further and create some fancy demos!

What about a straight line that bends when both elements get closer?

<CodePen
  user="anon"
  slug-hash="yyVPKzb"
  title="Bending a straight line using pure CSS"
  :default-tab="['css','result']"
  :theme="dark"/>

Some physics using pure CSS! And the line stretches (gets thinner) if the elements are too far apart.

The idea is to define a static shape, then adjust the height based on the width. When the latter gets smaller, the height increases, and vice versa.

Here is a demo to better understand what’s going on. Resize the element to see how the curve behaves:

::: normal-demo Untitled

```html
<div class="container"></div>
```

```css
.container {
  --b: 10px; /* line thickness */
  --l: 500px; /* the wanted line length */
  
  outline: 2px dashed;
  padding: 20px 10px;
  container-type: inline-size;
  width: 400px;
  margin: 50px;
  overflow: hidden;
  resize: horizontal;
}
.container:before {
  content:"";
  display: block;
  --n: 4; 
  height: calc((2/var(--n))*(var(--l) - (pow(100cqw/1px,2)/(var(--l)/1px))*1px));
  --_b: max(6px,var(--b)*min(1,1.2*var(--l)/100cqw));
  border-bottom: var(--_b) dashed #556270;
  border-shape: shape(from 0 50%,curve to 25% 50% with 12.5% 0,smooth to 50% 50%,smooth to 75% 50%,smooth to 100% 50%) padding-box;
}

/* body { */
.code-demo-app {
  margin: 0;
  min-height: 40vh;
  display: grid;
  grid-auto-flow: column;
  place-content: center;
  align-items: center;
  background: white;
}
```

:::

<!-- <CodePen
  link="https://codepen.io/t_afif/pen/GgWYLmJ/485f81d03cccf3f0f50923efed37207e"
  title="Untitled"
  :default-tab="['css','result']"
  :theme="dark"/> -->

And don’t ask me about the math; I had to ask [<VPIcon icon="fas fa-globe"/>two](https://math.stackexchange.com/q/5130987/695610) [<VPIcon icon="fas fa-globe"/>questions](https://math.stackexchange.com/q/5131829/695610) online to find a good approximation of some complex formulas.

Let’s try something different: a zig-zag connector. This one is not robust, so don’t stretch it too far, or it may break. Don’t say I didn’t warn you!

<CodePen
  user="anon"
  slug-hash="emvQpJJ"
  title="Foldable Zig-Zag Connector (drag the circles!)"
  :default-tab="['css','result']"
  :theme="dark"/>

A double zig-zag, maybe?

<CodePen
  user="anon"
  slug-hash="WbpYQrB"
  title="Double Foldable Zig-Zag Connector (drag the circles!)"
  :default-tab="['css','result']"
  :theme="dark"/>

There are some scroll-driven animations, but don’t worry, I won’t bother you with a boring explanation. Enjoy the fun demos!

And what about a spring connector? You can go wild with this one; it won’t break!

::: normal-demo Untitled

```html
<div class="circle" name="--a" ></div>
<div class="circle" name="--b" ></div>

<div class="link" x="--a" y="--b">
  <a></a>
  <b></b>
  <c></c>
  <d></d>
</div>
```

```css
.link {
  --b: 5px; /* line thickness */
  
  pointer-events: none;
  --x: attr(x type(<custom-ident>));
  --y: attr(y type(<custom-ident>));
}

.link * {
  position: absolute;
  --_x: calc(anchor(var(--x) inside) + anchor-size(var(--x))/2 - .1px);
  --_y: calc(anchor(var(--y) inside) + anchor-size(var(--y))/2);
  container-type: size;
}
.link :is(a,b) {top:  var(--_x); bottom: var(--_y)}
.link :is(a,c) {left: var(--_x); right:  var(--_y)}
.link :is(c,d) {top:  var(--_y); bottom: var(--_x)}
.link :is(b,d) {left: var(--_y); right:  var(--_x)}

.link *:before {
  content: "";
  position: absolute;
  right: 0;
  bottom: 0;
  width: hypot(100cqh,100cqw);
  height: calc(120px - clamp(0px,(hypot(100cqh,100cqw) - 600px)/6,30px));
  transform: translate(0,50%) rotate(atan(100cqh/100cqw)) translate(0,calc(var(--b)/2));
  border-bottom: var(--b) solid #556270;
  transform-origin: right;
  display: if(style(calc(sign(1cqw)*sign(1cqh)) = 0):none);
  --s: 10px;
  border-shape: shape(from 0,
     curve  to calc(12.5% + var(--s)) with 5% 100%/calc(12.5% + var(--s)) 100%,
     smooth to calc(12.5% - var(--s)) with calc(12.5% - var(--s)) 000%,
     smooth to calc(25%   + var(--s)) with calc(25%   + var(--s)) 100%,
     smooth to calc(25%   - var(--s)) with calc(25%   - var(--s)) 000%,
     smooth to calc(37.5% + var(--s)) with calc(37.5% + var(--s)) 100%,
     smooth to calc(37.5% - var(--s)) with calc(37.5% - var(--s)) 000%,
     smooth to calc(50%   + var(--s)) with calc(50%   + var(--s)) 100%,
     smooth to calc(50%   - var(--s)) with calc(50%   - var(--s)) 000%,
     smooth to calc(62.5% + var(--s)) with calc(62.5% + var(--s)) 100%,
     smooth to calc(62.5% - var(--s)) with calc(62.5% - var(--s)) 000%,
     smooth to calc(75%   + var(--s)) with calc(75%   + var(--s)) 100%,
     smooth to calc(75%   - var(--s)) with calc(75%   - var(--s)) 000%,
     smooth to calc(87.5% + var(--s)) with calc(87.5% + var(--s)) 100%,
     smooth to calc(87.5% - var(--s)) with calc(87.5% - var(--s)) 000%,
     smooth to 100% with 100% 100%,
  
  ) padding-box;
}

.link b {scale: -1  1}
.link c {scale:  1 -1}
.link d {scale: -1 -1}

.link :is(b,c):before {
  transform: translate(0,50%) rotate(atan(100cqh/100cqw)) translate(0,calc(var(--b)/-2)) scale(1,-1);
}

.circle {
  position: absolute;
  left: 10%;
  top: 10%;
  width: 120px;
  aspect-ratio: 1;
  background: 
    radial-gradient(#556270 12px,#0000 13px) 
    #45ADA8;
  border-radius: 50%;
  anchor-name: attr(name type(<custom-ident>));
}
.circle + .circle {
  background-color: #FA6900;
  left: 72%;
  top: 40%;
}

/* body { */
.code-demo-app {
  margin: 0;
  min-height: 40vh;
  display: grid;
  grid-auto-flow: column;
  place-content: center;
  align-items: center;
  background: white;
}
```

```js
const A = document.querySelectorAll('.circle');
let D = [];
let O = [[]];

for(let i = 0;i<A.length;i++) {
  D[i] = 0;O[i] = [];
  A[i].addEventListener('mousedown', (e) => {
    D[i] = 1;
    const rect = e.target.getBoundingClientRect();
    O[i][0] = e.clientX - rect.left;
    O[i][1] = e.clientY - rect.top;
  });
}

document.addEventListener('mousemove', (e) => {
  for(let i = 0;i<A.length;i++) {
    if(D[i]) {
      A[i].style.left = (e.clientX - O[i][0]) + 'px';
      A[i].style.top = (e.clientY - O[i][1]) + 'px';
    }
  }
});

document.addEventListener('mouseup', () => {
  for(let i = 0;i<A.length;i++) {D[i] = 0;}
});
```

:::

<!-- <CodePen
  link="https://codepen.io/t_afif/pen/OPpBYrw/fad6d7e845323f920d5d3119cafb985a"
  title="Untitled"
  :default-tab="['css','result']"
  :theme="dark"/> -->

Do you have another crazy connector idea? Share it in the comments. I am up for any CSS coding challenge.

---

## Conclusion

We are done! I hope you enjoyed this series. Another one packed with a lot of CSS fun. Do you remember when creating basic shapes was a nightmare?! Now, we can make graphs with complex connections that even SVG cannot easily create!

Again, what we have done is not something for production (at least not yet). Use it for fun, use it to create fancy stuff, but most importantly, understand the features we have used: anchor positioning, `shape()`, `border-shape`, `if()` conditions, etc. Once they are widely available, you will definitely use them in production.

::: info Article Series

```component VPCard
{
  "title": "Two Circles, One Arrow, and Anchor Positioning",
  "desc": "Drawing an line with arrows pointing to the center of two arbitrary elements measuring and displaying the distance between them doesn't seem like it would be possible in CSS alone... but... ",
  "link": "/blog.master.dev/two-circles-one-arrow-and-anchor-positioning.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

```component VPCard
{
  "title": "Mastering CSS Shapes with border-shape for Dynamic Designs",
  "desc": "Explore dynamic CSS connections with border-shape in this tutorial, enhancing your designs with stylish curves and interactive shapes.",
  "link": "/blog.master.dev/two-circles-one-connection-and-border-shape.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

```component VPCard
{
  "title": "Creating Diagrams and Graphs Using Modern CSS",
  "desc": "The final part of the connectors series: dynamic connections that pick the closest sides, static connections that always leave from the same edge, and some bendy, zig-zag, and spring connectors, all built with anchor positioning, border-shape, shape(), and if().",
  "link": "/blog.master.dev/creating-diagrams-and-graphs-using-modern-css.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

:::

[![](https://i0.wp.com/blog.master.dev/wp-content/uploads/2024/03/wavy-thumb.jpg?fit=1000%2C500&quality=89&ssl=1&resize=350%2C200)](https://blog.master.dev/creating-wavy-circles-with-fancy-animations/ "Creating Wavy Circles with Fancy Animations in CSS")

#### [Creating Wavy Circles with Fancy Animations in CSS](https://blog.master.dev/creating-wavy-circles-with-fancy-animations/ "Creating Wavy Circles with Fancy Animations in CSS")

In a previous article, we created flower-like shapes using modern CSS (mask, trigonometric functions, etc). This article is a follow-up where we will create a similar shape and also introduce some fancy animations. Here is a demo of what we are building. Hover the image to see the animation CodePen…

```component VPCard
{
  "title": "Mastering CSS Shapes with border-shape for Dynamic Designs",
  "desc": "Explore dynamic CSS connections with border-shape in this tutorial, enhancing your designs with stylish curves and interactive shapes.",
  "link": "/blog.master.dev/two-circles-one-connection-and-border-shape.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

```component VPCard
{
  "title": "Understanding CSScorner-shapeand the Power of the Superellipse",
  "desc": "The CSS corner-shape property (very new! only in Chrome Canary!) is useful in basic use cases, for advanced shape making, and the superellipse() function is *extra* powerful.",
  "link": "/blog.master.dev/understanding-css-corner-shape-and-the-power-of-the-superellipse.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "Creating Diagrams and Graphs Using Modern CSS",
  "desc": "The final part of the connectors series: dynamic connections that pick the closest sides, static connections that always leave from the same edge, and some bendy, zig-zag, and spring connectors, all built with anchor positioning, border-shape, shape(), and if().",
  "link": "https://chanhi2000.github.io/bookshelf/blog.master.dev/creating-diagrams-and-graphs-using-modern-css.html",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```
