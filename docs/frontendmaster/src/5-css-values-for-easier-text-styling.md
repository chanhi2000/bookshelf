---
lang: en-US
title: "5 CSS Values for Easier Text Styling"
description: "Article(s) > 5 CSS Values for Easier Text Styling"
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
      content: "Article(s) > 5 CSS Values for Easier Text Styling"
    - property: og:description
      content: "5 CSS Values for Easier Text Styling"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/blog.master.dev/5-css-values-for-easier-text-styling.html
prev: /programming/css/articles/README.md
date: 2026-11-18
isOriginal: false
author:
  - name: Preethi Sam
    url: https://blog.master.dev/author/preethisam/
cover: https://blog.master.dev/wp-json/social-image-generator/v1/image/11991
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
  name="5 CSS Values for Easier Text Styling"
  desc="Sometimes picking the right value matters more than picking the right property. Here are five CSS values (unset, AccentColor, ch, from, and revert-layer) that take a lot of the work out of styling text."
  url="https://blog.master.dev/5-css-values-for-easier-text-styling/"
  logo="https://blog.master.dev/favicon.ico"
  preview="https://blog.master.dev/wp-json/social-image-generator/v1/image/11991"/>

In CSS, *properties* are many, but *values* are myriad. Between data types, keywords, and functions, there’s a lot to choose from. And sometimes it’s picking the right value that gets the job done, or at least makes it easier. We’ll look into a few such values for tractable text styles in this article.

::: info Article Series

```component VPCard
{
  "title": "5 CSS Properties You Should Know for Better Text Designs",
  "desc": "Includes background-clip for masking backgrounds, vertical-align for aligning elements, box-decoration-mode for consistent edge styling, letter-spacing for spacing control, and text-combine-upright for vertical text layouts.",
  "link": "/blog.master.dev/typographic-css-tricks.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

```component VPCard
{
  "title": "5 Good Choices for HTML Containers",
  "desc": "Divs and spans are fine, but purposefully meaningless. Often the meaning actually matters, so let's look at some of those situations.",
  "link": "/blog.master.dev/5-good-choices-for-html-containers.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

```component VPCard
{
  "title": "5 CSS Values for Easier Text Styling",
  "desc": "Sometimes picking the right value matters more than picking the right property. Here are five CSS values (unset, AccentColor, ch, from, and revert-layer) that take a lot of the work out of styling text.",
  "link": "/blog.master.dev/5-css-values-for-easier-text-styling.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

:::

---

## 1. `unset`

When an inheritable property is `unset`, it draws its value from the nearest ancestor, behaving as if the property were set to `inherit`. If no ancestor defines it or the property is not naturally inherited, it takes from the UA defaults (not the UA stylesheet), matching the `initial` value.

That’s why, if it’s about **undoing a current style — set by the author or UA stylesheet — and the value can either come from an ancestor or the UA default**, `unset` is the value we need.

Text elements such as `<h1>`, `<code>`, and `<strong>` carry specific UA styling that differs from the defaults. `<h1>`, for example, uses a large font size and weight.

When we don’t want to keep UA’s styling, we have to override it. For that, however, we don’t always need to give those properties brand new values.

Sometimes, letting them inherit from an ancestor or use the default is better.

```xml
<header>
  <h1>Mac</h1>
  <!-- ... -->
</header>
<article>
  <h2>MacBook Air</h2>
  <!-- ... -->
</article>
<article>
  <h2>MacBook Pro</h2>
  <!-- ... -->
</article>
```

```css
header {
  font-weight: 700;
}
h1, h2, h3 {
  /* Default to initial or inherited values */
  font-weight: unset;
}
```

<CodePen
  link="https://codepen.io/editor/rpsthecoder/pen/01a1db5c-0170-7900-8180-9361d80ced1f"
  title="`unset` usage example"
  :default-tab="['css','result']"
  :theme="dark"/>

The headings inside `<header>` inherit the `font-weight` value of `700`, but everywhere else, their `font-weight` value is the default `normal`.

---

## 2. `AccentColor`

In CSS, *system colors* are a set of keywords denoting OS theme colors. They have existed since the late ’90s. They helped sync web designs to the operating system’s aesthetic. Over time, the colors were revamped, and some new additions were made, one of which is `AccentColor`.

In spite of `AccentColor` sounding like a hypernym, I call this “The Standard Blue,” because that’s the color we get by default.

In theory, `AccentColor` is supposed to **return the system’s accent color or the value `of accent-color`, if there is one, and it’s supported by the browser**. But for privacy and security, trackers can’t follow a series of distinct bright yellow checkboxes across multiple websites; browsers don’t use the system’s accent color.

Instead, the browsers set **the standard blue as `AccentColor`**. The standard blue isn’t standardized, but it’s a nice blue.

For a rough prototype design, or a minimalist look that resembles a typical OS appearance, `AccentColor` provides a simple choice.

```css
summary {
  color: AccentColor;
}
```

<CodePen
  link="https://codepen.io/editor/rpsthecoder/pen/01a1db5f-3cf8-761b-8383-346997e70681"
  title="`AccentColor` usage example"
  :default-tab="['css','result']"
  :theme="dark"/>

::: note

If fingerprinting protection is disabled, the browser might return the operating system’s accent color for `AccentColor`.

:::

---

## 3. `ch`

Introduced with CSS3, `ch` is a unit called *“character”* and is of the `<length>` data type. One unit of `ch` takes up space that’s **as wide as the number zero** in a given set of type.

Typically, this is used in tandem with a monospace font, where all glyphs (characters) are of equal width, to set a text input’s width to match the exact number of characters it’s supposed to accept.

```css
#mobileNumber {
  width: 10ch;
  font-family: monospace;
}
```

If the font is stable, `ch` can also make it easier to decide on a value for style declarations where **the width of the zero glyph gives a nice measure of length to be used**.

For instance, in `text-indent` or `padding`, instead of trying to come up with a pixel value like `6px` or `12px`, a `ch` unit creates a nice indent or padding space for the text. It’s like saying, “make a gap that’s about this many zeros wide.”

```css
menu {
  font-family: Palatino, 'Palatino Linotype';
  font-size: 14px;
  display: flex;
  gap: 1ch;
}
li {
  padding: 2ch;
  border-radius: 1ch;
}
```

<CodePen
  link="https://codepen.io/editor/rpsthecoder/pen/01a1db62-d140-7218-bbe3-40baf24136ad"
  title="`ch` usage example"
  :default-tab="['css','result']"
  :theme="dark"/>

::: note

The `ex` unit (the height of the lowercase x) can be used similarly for vertical spaces around text.

:::

---

## 4. `from`

About two years ago, relative color syntax became widely available across browsers. The keyword `from` was added to all the color functions (including the recently Baseline `alpha()`). It tells the browser to **use the color following that keyword as the base color** and adjust it based on the rest of the function’s parameters.

One amazing thing about this syntax is that we don’t have to provide the base color in the same color space as the function. The `from` color can be provided using **any of the color notations available**.

This makes it easy to build color schemes for background and text.

```css
strong {
  color: rgb(8, 61, 16);
  --c: hsl(from currentcolor h s 45);
  text-shadow: 
      1px 1px 0px var(--c),
      2px 2px 0px var(--c),
      3px 3px 0px currentColor,
      4px 4px 0px currentColor,
      5px 5px 0px var(--c),
      6px 6px 0px var(--c);
}
```

<CodePen
  link="https://codepen.io/editor/rpsthecoder/pen/01a1db63-e23e-742d-afdd-9a87cdbc35d2"
  title="`from` usage example"
  :default-tab="['css','result']"
  :theme="dark"/>

---

## 5. `revert-layer`

CSS layers are good for organizing code and compartmentalizing modules. When arranged in the right order, we get the right value for a property in the right place.

But under certain circumstances, we want to **drop the value applied in a layer higher in the hierarchy and return to the one in a lower layer**.

For example, we style text to look good, but when printing or for readability, that styling might need to be more basic. Or we set our own default values, then set theme or component values on top of them, and in some elements, the component values need to be removed to fall back to our defaults.

```xml
<article>
  <h2>The Pulitzer Prize for Public Service</h2>
  <!-- ... -->
  <figure>
    <blockquote>
      <h2>How the World Missed Covid-19's Silent Spread</h2>
      <!-- ... -->
    </blockquote>
    <!-- ... -->
  </figure>
<!-- ... -->
</article>
```

```css
@layer base {
  /* author default for all headings */
  h1, h2, h3, h4 {
    font-weight: 500;
    font-size:   1em;
  }
}

@layer feature {
  h2 {
    /* feature headline */
    font-weight: 700;
    font-size:   1.2em;
  }
  blockquote h2 {
    /* quote headline */
    font-weight: revert-layer;
    font-size:   revert-layer;
  }
}
```

<CodePen
  link="https://codepen.io/editor/rpsthecoder/pen/01a1db61-4300-76ff-9a2f-84f9bcb4ae50"
  title="`revert-layer` usage example"
  :default-tab="['css','result']"
  :theme="dark"/>

All heading elements were given author-defined default values. The feature styles override those default values, but for a headline inside a blockquote, the style reverts to the author’s defaults.

There are still a lot more such values to explore: `revert`, `system-ui`, `currentColor`, etc. These can help you create and manage text styles and might reduce the need to declare or hardcode many values.

::: info Article Series

```component VPCard
{
  "title": "5 CSS Properties You Should Know for Better Text Designs",
  "desc": "Includes background-clip for masking backgrounds, vertical-align for aligning elements, box-decoration-mode for consistent edge styling, letter-spacing for spacing control, and text-combine-upright for vertical text layouts.",
  "link": "/blog.master.dev/typographic-css-tricks.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

```component VPCard
{
  "title": "5 Good Choices for HTML Containers",
  "desc": "Divs and spans are fine, but purposefully meaningless. Often the meaning actually matters, so let's look at some of those situations.",
  "link": "/blog.master.dev/5-good-choices-for-html-containers.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

```component VPCard
{
  "title": "5 CSS Values for Easier Text Styling",
  "desc": "Sometimes picking the right value matters more than picking the right property. Here are five CSS values (unset, AccentColor, ch, from, and revert-layer) that take a lot of the work out of styling text.",
  "link": "/blog.master.dev/5-css-values-for-easier-text-styling.md",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

:::

[![](https://i0.wp.com/blog.master.dev/wp-content/uploads/2026/06/tree.jpg?fit=1200%2C720&quality=89&ssl=1&resize=350%2C200)](https://blog.master.dev/demystifying-the-view-transition-pseudo-tree/ "Demystifying the View Transition Pseudo Tree")

#### [Demystifying the View Transition Pseudo Tree](https://blog.master.dev/demystifying-the-view-transition-pseudo-tree/ "Demystifying the View Transition Pseudo Tree")

Each pseudo element plays a distinct role in how the view transition animates. The browser does most of the heavy lifting though, which makes it a little hard to see what’s actually happening under the hood.

[![](https://i0.wp.com/blog.master.dev/wp-content/uploads/2026/02/menu.jpg?fit=1200%2C857&quality=89&ssl=1&resize=350%2C200)](https://blog.master.dev/anchored-menus-and-a-lesson-in-scoping/ "Anchored Menus and a Lesson in Scoping")

#### [Anchored Menus and a Lesson in Scoping](https://blog.master.dev/anchored-menus-and-a-lesson-in-scoping/ "Anchored Menus and a Lesson in Scoping")

Turns out `anchor-scope` is pretty darn useful for button/menu setups that will appear multiple times on the same page.

[![](https://i0.wp.com/blog.master.dev/wp-content/uploads/2026/11/true-false.jpg?fit=1200%2C720&quality=89&ssl=1&resize=350%2C200)](https://blog.master.dev/true-or-false-in-css/ "true or false in CSS")

#### [true or false in CSS](https://blog.master.dev/true-or-false-in-css/ "true or false in CSS")

CSS doesn’t have a boolean type, but it does have the true and false keywords. Register a custom property that only accepts them, flip it with :has(), and container style queries turn messy :checked selector combinations into readable conditions.

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "5 CSS Values for Easier Text Styling",
  "desc": "Sometimes picking the right value matters more than picking the right property. Here are five CSS values (unset, AccentColor, ch, from, and revert-layer) that take a lot of the work out of styling text.",
  "link": "https://chanhi2000.github.io/bookshelf/blog.master.dev/5-css-values-for-easier-text-styling.html",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```
