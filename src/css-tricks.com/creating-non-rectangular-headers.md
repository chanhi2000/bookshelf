---
lang: en-US
title: "Creating Non-Rectangular Headers"
description: "Article(s) > Creating Non-Rectangular Headers"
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
      content: "Article(s) > Creating Non-Rectangular Headers"
    - property: og:description
      content: "Creating Non-Rectangular Headers"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/css-tricks.com/creating-non-rectangular-headers.html
prev: /programming/css/articles/README.md
date: 2017-02-14
isOriginal: false
author:
  - name: Erik Kennedy
    url: https://css-tricks.com/author/erik-d-kennedy/
cover: https://css-tricks.com/wp-content/uploads/2017/02/boosted_bonobo-1.png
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
  name="Creating Non-Rectangular Headers"
  desc="Over at Medium, Jon Moore recently identified ”non-rectangular headers” as a tiny trend. A la: it's not crazy popular yet, but just you wait, kiddo. We're talking about headers (or, more generally, any container element) that have a non-rectangular shape. Such as trapezoids, complex geometric shapes, rounded/elliptical, or even butt-cheek shaped."
  url="https://css-tricks.com/creating-non-rectangular-headers"
  logo="https://css-tricks/favicon.svg"
  preview="https://css-tricks.com/wp-content/uploads/2017/02/boosted_bonobo-1.png"/>

Over at Medium, Jon Moore recently identified “non-rectangular headers” as a [tiny trend (<VPIcon icon="fa-brands fa-medium"/>`ux-power-tools`)](https://medium.com/ux-power-tools/tiny-trends-1-non-rectangular-headers-e8d2d4ee578f). A la: it’s not crazy popular yet, but just you wait, kiddo.

We’re talking about headers (or, more generally, any container element) that have a non-rectangular shape.

Such as **trapezoids**:

![[<VPIcon icon="fa-brands fa-dribbble"/>By Patrick Kantor](https://dribbble.com/shots/3192923-Hero-Banner-Mobile-First-Concept)](https://css-tricks.com/wp-content/uploads/2017/02/artboard_hero_banner.jpg)

Or more **complex geometric shapes**:

![[<VPIcon icon="fa-brands fa-dribbble"/>Robin Movies by Asar Morris](https://dribbble.com/shots/3192224-Robin-Movies)](https://css-tricks.com/wp-content/uploads/2017/02/movies.png)

![By Marc Clancy](https://css-tricks.com/wp-content/uploads/2020/11/image07.png)

Or **rounded/elliptical**:

![[<VPIcon icon="fa-brands fa-dribbble"/>Music app landing page by Ibnu Mas’ud](https://dribbble.com/shots/3189803-Music-Streaming-Apps-Landing-Page)](https://css-tricks.com/wp-content/uploads/2020/11/image02.png)

Or even **butt-cheek shaped**:

![[<VPIcon icon="fa-brands fa-dribbble"/>Plutio by Leo Bassam.](https://dribbble.com/shots/3206688-Plutio-landing-page) Sorry Leo, I can’t unsee it. And now, dear reader, you can’t either.](https://css-tricks.com/wp-content/uploads/2020/11/image05.png)

My money is on these gaining popularity too. So let’s beat the crowd, and talk about a few ways of coding these up. Because let’s face it: they do look pretty awesome.

---

## Image

Perhaps the simplest way to create any of the non-rectangular headers pictured above is to slap an image on top of your header.

<CodePen
  user="anon"
  slug-hash="ZEpEPGK"
  title="Image file-based non-rectangular header"
  :default-tab="['css','result']"
  :theme="dark"/>

But there are a few issues here:

- Responsive behavior? These masks tend to be full-width, and it becomes tedious to define multiple widths of the shape (e.g. srcset) or risk pixelation of raster assets.
- It’s a totally separate file that needs to be fetched from the server – seems wasteful for simple shapes.
- It’s slow to iterate in-browser if you have to re-export an image file(s) from your design program.

We can solve all of these problems at once. You might already know where *this* one is going.

---

## SVG

Compared to exporting a JPG from Sketch, using an inline SVG is more performant, easy to make responsive, and easy to iterate the design of. In fact, for most cases, this is the way I’d recommend using. Versatile, cross-browser, vector, and fabulous.

<CodePen
  user="anon"
  slug-hash="ygpwZg"
  title="SVG trapezoidal header"
  :default-tab="['css','result']"
  :theme="dark"/>

With an angled background one like, one choice you have to make is: what should remain constant as the screen-width changes, the angle or the height differential between the two sides?

If you want the *angle* to remain constant, set the height of the SVG in vw:

![](https://css-tricks.com/wp-content/uploads/2017/02/image06.png)

If you want the height differential to remain constant, set the height of the SVG in pixels:

![](https://css-tricks.com/wp-content/uploads/2017/02/image04.png)

And you need not pick just one – we can style this responsively, since SVG elements are subject to media queries. Check out this geometric style header at widths below and above 700px.

<CodePen
  user="anon"
  slug-hash="zNpXee"
  title="Responsive SVG header"
  :default-tab="['css','result']"
  :theme="dark"/>

Shoot, son. What’s not to love? Oh, and we can even do the butt-cheeks style.

<CodePen
  user="anon"
  slug-hash="xgpevv"
  title="SVG “butt-cheeks” header"
  :default-tab="['css','result']"
  :theme="dark"/>

(Perhaps that’s more properly done with beziers, but you get the idea!)

One more thing worth nothing, and that is if you want to do an SVG background *entirely* in CSS, you could save the SVG and reference its URL in a pseudo element.

```css
header::after {
  content: "";
  position: absolute;
  bottom: 0;
  width: 100%;
  height: 100px;
  background: url(divider.svg);
}
```

And if you use `divider.svg` as a repeating element in different scenarios, you can also color it different as you need:

```css
header::after polygon {
  fill: white;
}
```

But here’s an issue: what if the section below the header has a complicated background? In all these examples so far, we’ve just assumed a plain white background. What if there’s a fancy gradient, or another background image or something? Then what?

---

## clip-path

This property comes to the rescue if you have a moderately complex background below the header, and therefore want the masking to be done from *within* the non-rectangular header, as opposed to by an element *after* it.

<CodePen
  user="anon"
  slug-hash="KaZLwe"
  title="Non-Rectangular Header Using Clip-Path"
  :default-tab="['css','result']"
  :theme="dark"/>

And like the similar SVG syntax, if you want to change the responsive behavior of the above from *angle-is-held-constant* to *height-differential-is-held-constant*, you can change the calculated height to a simple percentage.

Clip-path’s biggest downside? Browser support is [<VPIcon icon="iconfont icon-caniuse"/>not that great](http://caniuse.com/#feat=css-clip-path). However, depending on how important your non-rectangular header or div is, it might qualify as a progressive enhancement. In which case, clip-path away!

---

## border-radius

Now, up to now, we’ve only mentioned methods that work for generating all the shapes I called out above. However, if we know what particular shape we want our header to have, we might have access to an easier way.

For instance, a *convex* elliptical header is a perfect fit for `border-radius`.

<CodePen
  user="anon"
  slug-hash="NdXVdM"
  title="Convex elliptical header"
  :default-tab="['css','result']"
  :theme="dark"/>

And a concave elliptical header could simply have the border-radius on the element after the header.

```css
section {
  border-bottom-left-radius: 50% 20%;
  border-bottom-right-radius: 50% 20%;
}
```

Another benefit to this method is that the background of the section below the header could still have background images.

---

## transform: skew

If we know that we want to create do a trapezoidal header, we can use a CSS transform to skew the whole thing.

<CodePen
  user="anon"
  slug-hash="EZozpV"
  title="Trapezoid Header Using Transform: SkewY"
  :default-tab="['css','result']"
  :theme="dark"/>

This has the side effect of skewing any child elements of the skewed element, so you’ll want to add a child element in the header that gets skewed, and everything else will go in sibling elements.

![Skewed.](https://css-tricks.com/wp-content/uploads/2017/02/skewed.png)

![And unskewed.](https://css-tricks.com/wp-content/uploads/2020/11/image01-1-1024x650.png)

Stripe’s homepage design uses this method, and even more brilliantly, they include a few children spans (each is a block of color) that get skewed with the parent element, creating a more complex and colorful effect.

---

## Which is best?

As far as I’m concerned, SVG is generally the way to go. However, if you have a more complex background below the header, then the best choice depends on the shape. In that case, I’d investigate if `skew` or `border-radius` could meet the art direction needed, or if browser support was enough of a non-issue to go with `clip-path`.

|  | **Allows complex BG below** | **Browser support** | **Shapes creatable** |
| ---: | :---: | :---: | :---: |
| **Image** | No | Yes | All |
| **SVG** | No | Yes | All |
| **Clip-path** | Yes | No | All |
| **Border-radius** | Yes | Yes | Elliptical only |
| **Transform: skew** | Yes | Yes | Trapezoidal only |

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "Creating Non-Rectangular Headers",
  "desc": "Over at Medium, Jon Moore recently identified ”non-rectangular headers” as a tiny trend. A la: it's not crazy popular yet, but just you wait, kiddo. We're talking about headers (or, more generally, any container element) that have a non-rectangular shape. Such as trapezoids, complex geometric shapes, rounded/elliptical, or even butt-cheek shaped.",
  "link": "https://chanhi2000.github.io/bookshelf/css-tricks.com/creating-non-rectangular-headers.html",
  "logo": "https://css-tricks/favicon.svg",
  "background": "rgba(17,17,17,0.2)"
}
```
