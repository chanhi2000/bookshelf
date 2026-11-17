---
lang: en-US
title: "Let’s Create random() CSS Shapes"
description: "Article(s) > Let’s Create random() CSS Shapes"
icon: fa-brands fa-css3-alt
category:
  - CSS
  - Article(s)
tag:
  - blog
  - css-tricks.com
  - css
head:
  - - meta:
    - property: og:title
      content: "Article(s) > Let’s Create random() CSS Shapes"
    - property: og:description
      content: "Let’s Create random() CSS Shapes"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/css-tricks.com/random-css-shapes.html
prev: /programming/css/articles/README.md
date: 2026-12-07
isOriginal: false
author:
  - name: Temani Afif
    url: https://css-tricks.com/author/afiftemani/
cover: https://css-tricks.com/wp-content/uploads/2026/12/blue-gradient-wavy-edge.png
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
  name="Let’s Create random() CSS Shapes"
  desc="In case you missed it, we got a new random()! Follow along to master this new CSS feature while creating cool shapes!"
  url="https://css-tricks.com/random-css-shapes"
  logo="https://css-tricks/favicon.svg"
  preview="https://css-tricks.com/wp-content/uploads/2026/12/blue-gradient-wavy-edge.png"/>

It’s me again to talk about [<VPIcon icon="fas fa-globe"/>CSS Shapes](https://css-shape.com/)! This time, we are going to add a touch of randomness. In case you missed it, we got a new [**`random()`**](/css-tricks.com/almanac-functions/random.md) function and making shapes is the perfect exercise to learn about it. Follow along to master this new CSS feature while creating cool shapes!

<BaselineStatus featureid="random-function" />

---

## Triangle

Let’s start with the simplest shape. A [**`polygon()`**](/css-tricks.com/almanac-functions/polygon.md) with three points gets us a triangle:

```css
clip-path: polygon(x1 y1, x2 y2, x3 y3);
```

If we consider that all the values are percentages, we can generate them using `random(0%, 100%)`.

```css
clip-path: polygon(
  random(0%, 100%) random(0%, 100%),
  random(0%, 100%) random(0%, 100%),
  random(0%, 100%) random(0%, 100%)
);
```

We are generating 6 different values uniformly picked from the range `[0% 100%]`.

Our first random shape is done!

<CodePen
  link="https://codepen.io/editor/t_afif/pen/01a1e62b-8a1e-73b9-b3ad-a1cd69508846/a4505931b192f5b314a9fd980c580cad"
  title="Untitled"
  :default-tab="['css','result']"
  :theme="dark"/>

Hmm, not that good, right? It’s either too small, too stretched, or locked in one corner. Well, an ugly triangle!

![3 Triangles generated randomly](https://css-tricks.com/wp-content.md#uploads/2026/12/triangles-in-boxes.png)

We did nothing wrong, but since we went full random, the points can be placed anywhere, so we can expect any kind of triangles, even the ugly ones.

To improve this, we need to control the randomness by limiting the area of each point. In other words, we should not consider the full range `[0% 100%]` but a smaller and prettier one for each value.

Let’s try the following:

```
clip-path: polygon(
  random(30%, 70%) random(0%, 20%),
  random(0%, 20%) random(75%, 100%),
  random(80%, 100%) random(75%, 100%)
);
```

<CodePen
  link="https://codepen.io/editor/t_afif/pen/01a1e635-8b9d-7e70-b66d-3dac25bb417f/10e14016b2078728fd3fa47967aa1366"
  title="Untitled"
  :default-tab="['css','result']"
  :theme="dark"/>

A lot better! We have a triangle that fills a bigger area and looks centered.

The code should be self-explanatory, but here is another demo to illustrate the different areas where each point can be generated.

<CodePen
  user="anon"
  slug-hash="01a1e9b7-831d-7f7d-a1a4-a51234169913/48111d7e5e84f6b725186189649be802"
  title="Untitled"
  :default-tab="['css','result']"
  :theme="dark"/>

The first rule when working with random is to avoid going full random. Controlling or limiting the range of the values is an important strategy to get a good visual result. It’s even better if you introduce CSS variables to have more control. We will see more elaborate examples a bit later.

Speaking about variables, let’s try the following:

```css
.triangle {
  --r: random(75%, 100%);
    clip-path: polygon(
      random(30%, 70%) random(0%, 20% ),
      random(0% , 20%) var(--r),
      random(80%,100%) var(--r)
    );
}
```

Two points share the same `random()` configuration, so let’s use a variable for it. What do you think about this? Will they now have the same value?

The answer is No!

It may sound surprising, but the above code is the same as the previous one. The computation of `random()` is done after the variable substitution, so both get a different value. This is not something new or related to `random()`. CSS variables have always worked that way, but since we generally deal with static values, we don’t really care about when the computation is done.

This behavior can be changed if we register the value using `@property`:

```css
@property --r {
  syntax: "<percentage>";
  inherits: true;
  initial-value: 0%;
}

.triangle {
  --r: random(75%, 100%);
  clip-path: polygon(
    random(30%, 70%) random(0%, 20% ),
    random(0% , 20%) var(--r),
    random(80%,100%) var(--r)
  );
}
```

Now, `--r` is computed before the substitution.

> Before, after?! How to know?

Yes, it can be tricky (even [<VPIcon icon="iconfont icon-w3c"/>the Spec is hard to decipher](https://w3.org/TR/css-values-5/#arbitrary-substitution)), but keep it simple in your mind. If the variable is not registered (the default behavior): substitute then compute. If the variable is registered: compute then substitute.

You will probably face more complex situations but in most of the cases, that simple thinking is enough to understand what’s going on.

Using the last code, the bottom side of the triangle is straight because both points share the same Y value

<CodePen
  link="https://codepen.io/editor/t_afif/pen/01a1e66f-bf55-735a-9ef8-c1dc9b4da6e8/3489c6fa107918f5864818fce6127249"
  title="Untitled"
  :default-tab="['css','result']"
  :theme="dark"/>

We can also achieve the same result (without registering the variable) as below:

```css
.triangle {
  --r: random(--y, 75%, 100%);
  clip-path: polygon(
    random(30%, 70%) random(0%, 20% ),
    random(0% , 20%) var(--r),
    random(80%,100%) var(--r)
  );
}
```

`random()` accepts a first optional argument called random key defined as below:

> The optional controls which random functions in the document will share a random base value and which will get distinct values.

By defining an explicit name `--y`, both `random()` get the same value. We are still computing after the substitution, but the computation will be the same.

> Every random function using the same random cache name will get the same random value; every one using a different random cache name will get unrelated random values.

<CodePen
  link="https://codepen.io/editor/t_afif/pen/01a1e68e-8ab5-7759-84d2-e75216970912/b8c879fdbe12447c76d7bd9cf994de84"
  title="Untitled"
  :default-tab="['css','result']"
  :theme="dark"/>

Did you notice something compared to the previous demo? Look closer.

Now both triangles share the same values! The naming is not scoped to the element, so **all** the values within the page are equal. We can scope it per element using `element-scoped`

```css
.triangle {
  --r: random(--y element-scoped, 75%, 100%);
  clip-path: polygon(
    random(30%, 70%) random(0%, 20% ),
    random(0% , 20%) var(--r),
    random(80%,100%) var(--r)
  );
}
```

Now **all** the values inside the **same** element are equal.

<CodePen
  link="https://codepen.io/editor/t_afif/pen/01a1e693-8bb7-78be-91c0-1b9ae6908def/8db4711517aa6605ef5806da84d131e5"
  title="Untitled"
  :default-tab="['css','result']"
  :theme="dark"/>

The random key is an important feature of `random()` and another way to have more control over your randomness. For now, keep in mind the “name + element-scoped” combo. You can dig into the other values later.

We are done with our first shape, and we know how to use `random()`. Let’s move to fancier shapes. Triangles are for beginners; we are here for the real fun and the complex shapes!

---

## Irregular Rectangle

Let’s add a fourth point and consider a rectangle with slightly inclined edges. I let you dissect the code alone as a small exercise.

```css
.rect {
  --r: random(5px, 30px);
  clip-path: polygon(
    var(--r)              var(--r),
    calc(100% - var(--r)) var(--r),
    calc(100% - var(--r)) calc(100% - var(--r)),
    var(--r)              calc(100% - var(--r))
  );
}
```

<CodePen
  link="https://codepen.io/editor/t_afif/pen/01a1e694-ea44-7900-ab49-09109ba1c92f/801a128678d333f1204174d925b59dba"
  title="Untitled"
  :default-tab="['css','result']"
  :theme="dark"/>

Another implementation to make sure we never get a straight edge (they are always inclined):

```css
.rect {
  --s: 20px;
  --r1: random(0px,  var(--s), 4px);
  --r2: random(2px, var(--s) + 2px, 4px);
  clip-path: polygon(
    var(--r1)              var(--r1),
    calc(100% - var(--r1)) var(--r2),
    calc(100% - var(--r2)) calc(100% - var(--r2)),
    var(--r2)              calc(100% - var(--r1))
  );
}
```

<CodePen
  link="https://codepen.io/editor/t_afif/pen/01a1e6ac-ad42-7c98-8626-03bcdc950b9e/aa8bc41e46632ccc7be565f4e8b4ebcf"
  title="Untitled"
  :default-tab="['css','result']"
  :theme="dark"/>

> What is that `4px` value?

It’s the step (optional) argument. By default, a random value can be any value in the specified range (ex: `6.2514px`). By providing a step, we define, well, the step!

- `random(0px, var(--s), 4px)` can give us the following values: `0px`, `4px`, `8px`, etc. until `var(--s)`.
- `random(2px, var(--s) + 2px, 4px)` can give us the following values: `2px`, `6px`, `10px`, etc. until `var(--s) + 2px`.

See that? `--r1` and `--r2` never get the same value; hence, two consecutive points never get the same X or Y value.

With the step argument, we now have the full syntax of `random()`

```css
random(random_key, start, end, step)
```

---

## Jagged Edge

What about a jagged edge like the below?

![Full-width section with a jagged edge at the top](https://css-tricks.com/wp-content.md#uploads/2026/12/teal-jagged-edge.png)

For this, we consider N points evenly spaced, each one with a different Y value.

```css
.jagged {
  --d: 40px;

  clip-path: polygon(100% 100%,0 100%,
    0%    random(0px, var(--d)),
    12.5% random(0px, var(--d)),
    25%   random(0px, var(--d)),
    37.5% random(0px, var(--d)),
    50%   random(0px, var(--d)),
    62.5% random(0px, var(--d)),
    75%   random(0px, var(--d)),
    87.5% random(0px, var(--d)),
    100%  random(0px, var(--d))
  )
}
```

Easy, right? I am starting from `0%`, and each time I increase the value by `12.5%`. 9 points, each one with a random Y value.

<CodePen
  link="https://codepen.io/editor/t_afif/pen/01a1ea0c-c0f6-7865-859b-4d4360751be5/7120a68f70efa21b979df010fa12394c"
  title="Untitled"
  :default-tab="['css','result']"
  :theme="dark"/>

We can rewrite the code differently to make it more generic and easy to adjust:

```css
.jagged {
  --n: 8; /* for 0 to 8 = 9 points */
  --d: 40px; /* control the depth, can be percentage */

  --r: random(0px, var(--d));
  clip-path: polygon(100% 100%,0 100%,
    calc(000% / var(--n))  var(--r),
    calc(100% / var(--n))  var(--r),
    calc(200% / var(--n))  var(--r),
    calc(300% / var(--n))  var(--r),
    calc(400% / var(--n))  var(--r),
    calc(500% / var(--n))  var(--r),
    calc(600% / var(--n))  var(--r),
    calc(700% / var(--n))  var(--r),
    calc(800% / var(--n))  var(--r)
  )
}
```

With the above, we can better see the indexes of each point going from `0` to `8`. All you have to do is update `--n` and add/remove as many points as you want.

And once we get loops in CSS (yes, it’s [on the way (<VPIcon icon="iconfont icon-github"/>`w3c/csswg-drafts`)](https://github.com/w3c/csswg-drafts/issues/13862)!), we can make a more flexible code where you only need to update the `--n` variable.

```
/* NON-OFFICIAL PSEUDO CODE */
.jagged {
  --n: 8;
  --d: 40px;
  --r: random(0px, var(--d));
  clip-path: polygon(100% 100%,0 100%,
    loop(--i to var(--n), {calc(var(--i)*100% / var(--n))  var(--r),})
  )
}
```

And, of course, we can adjust the code to have the jagged edge at the bottom.

<CodePen
  link="https://codepen.io/editor/t_afif/pen/01a1eb78-a242-775e-ae3d-ce8bba9d7716/94a5242c2dd9ae56f3bef9653d865c42"
  title="Untitled"
  :default-tab="['css','result']"
  :theme="dark"/>

Or both the top and the bottom

<CodePen
  link="https://codepen.io/editor/t_afif/pen/01a1eb7a-7c46-7a76-8684-dc2ed0d40499/2f44215065f6b007c85d7cd26f2f4dc4"
  title="Untitled"
  :default-tab="['css','result']"
  :theme="dark"/>

What about the right and the left side? Well, another homework assignment for you! And while we are at it, see if you can do the all-sides configuration (I have an [<VPIcon icon="fas fa-globe"/>online generator](https://css-generators.com/jagged-frame/) for it).

---

## Zig-Zag Divider

What about some random zig-zag:

![Full-width section with a zig-zag edge at the top](https://css-tricks.com/wp-content.md#uploads/2026/12/green-zigzag-edge.png)

It’s nothing but a special variation of the jagged edge. Can you think about how it could be done?

The main trick is to divide the points into two groups. Each group will have an Y value within a specific range.

```css
.zig-zag {
  --n: 8;
  --d: 80px; /* control the depth, can be percentage */

  --_r1: random(0px, var(--d)/2);
  --_r2: random(var(--d)/2,var(--d));

  clip-path: polygon(100% 100%, 0 100%,
    calc(000% / var(--n))  var(--_r2),
    calc(100% / var(--n))  var(--_r1),
    calc(200% / var(--n))  var(--_r2),
    calc(300% / var(--n))  var(--_r1),
    calc(400% / var(--n))  var(--_r2),
    calc(500% / var(--n))  var(--_r1),
    calc(600% / var(--n))  var(--_r2),
    calc(700% / var(--n))  var(--_r1),
    calc(800% / var(--n))  var(--_r2)
  );
}
```

Each point will either get a value within the range `[0 d/2]` or `[d/2 d]`. So the first point will have a bigger value than the second one, the second one a smaller value than the third one, the third one a bigger value than the fourth one, and so on. It’s a Zig-Zag!

<CodePen
  link="https://codepen.io/editor/t_afif/pen/01a1e8a8-c2dd-7642-8c62-63478ffeb975"
  title="Random top Zig-Zag"
  :default-tab="['css','result']"
  :theme="dark"/>

As I stated earlier, playing with the ranges and controlling them is the key to creating a lot of fancy and complex-looking shapes. It’s not about “placing all the points randomly” but more about “placing the points in specific positions with a small touch of randomness”.

::: info

Same as the jagged edge, we can easily create the bottom version or the top & bottom version. Yes, more homework for you, but you can find their code here as well:

<SiteInfo
  name="Random Zig-Zag Dividers"
  desc="Another fancy shape made possible using random()"
  url="https://css-tip.com/zig-zag-divider//"
  logo="https://css-tip.com/img/fav.png"
  preview="https://css-tip.com/og-images/a1bb6824.png"/>

:::

---

## Wavy Divider

If you are not in the zig-zag team, then you are for sure in the wavy team!

![**Full-width section with a wavy edge at the top**](https://css-tricks.com/wp-content.md#uploads/2026/12/blue-gradient-wavy-edge.png)

Another cool shape we can create with `random()`, but this one is a bit tricky because we need to rely on `shape()` and a few calculations.

In [**a previous article**](/css-tricks.com/complex-css-shapes-with-shape-function.md), I explained how we can create complex shapes using `shape()` and the curve command. One of the shapes was that wavy divider. If you want to understand the creation process, do yourself a favor and go read that article.

I will simply translate the pseudo-code I explained there into CSS using `random()`.

<CodePen
  link="https://codepen.io/editor/t_afif/pen/01a115c6-2235-71a3-bc94-f3382c71065e"
  title="top random wavy divider"
  :default-tab="['css','result']"
  :theme="dark"/>

I know, I know. The code is a bit complex and hard to read, but that’s the price to pay if we want such cool shapes. And to be honest, I already shared more complex code, so I suppose it’s not a big surprise for anyone.

The good news is that the code contains some kind of patterns where you can easily adjust it if you want to add/remove points. I also have [an online generator](https://css-generators.com/wavy-divider/) for the static version if you think the `random()` version is too much.

::: info

And for other variations (bottom and top-bottom), check this:

<SiteInfo
  name="Random Wavy Dividers"
  desc="Combining shape() and random() to create fancy wavy dividers"
  url="https://css-tip.com/random-wavy-shapes//"
  logo="https://css-tip.com/img/fav.png"
  preview="https://css-tip.com/og-images/71ad5241.png"/>

---

## Blob Shape

We cannot end this article without creating the coolest shape: The blob!

![Two images with blob shapes randomly generated](https://css-tricks.com/wp-content.md#uploads/2026/12/blob-shaped-image-clips.png)

I also have a detailed article about the creation process of this shape: “[**Creating Blob Shapes using clip-path: `shape()`**](/blog.master.dev/creating-blob-shapes-using-clip-path-shape.md)“. I made an implementation using Sass where I was able to use loops and random.

<CodePen
  user="anon"
  slug-hash="emmjoZE"
  title="Blob shape"
  :default-tab="['css','result']"
  :theme="dark"/>

And now, I can rely on `random()` to transform that code into native CSS. There is a cool hover effect as well.

<CodePen
  link="https://codepen.io/editor/t_afif/pen/01a0c5d3-35c4-7d9e-96cc-151d956fcae5"
  title="Random Blob Shapes (with hover effect)"
  :default-tab="['css','result']"
  :theme="dark"/>

Still complex code, but it follows the same logic as the wavy divider. A logic that we can simplify in the future once we get loops in CSS. And yes, I also have a [<VPIcon icon="fas fa-globe"/>blob generator](https://css-generators.com/blob/) for the static version.

---

## Conclusion

It was cool, right? We started with ugly random triangles, then we improved things until we reached fancy shapes such as blobs, zig-zag dividers, wavy dividers, etc. It was the perfect exercise to learn about the new `random()` function.

Do you remember when we had to rely on hacky workarounds (border, transform, gradients, etc.) to create simple shapes? Now, we can easily have random complex-looking shapes! Even SVG is probably out of this game. And if you think we are done, then let me tell you we are just at the beginning. This is just an overview of what can be done with modern CSS.

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "Let’s Create random() CSS Shapes",
  "desc": "In case you missed it, we got a new random()! Follow along to master this new CSS feature while creating cool shapes!",
  "link": "https://chanhi2000.github.io/bookshelf/css-tricks.com/random-css-shapes.html",
  "logo": "https://css-tricks/favicon.svg",
  "background": "rgba(17,17,17,0.2)"
}
```
