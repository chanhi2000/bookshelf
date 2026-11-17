---
lang: en-US
title: "true or false in CSS"
description: "Article(s) > true or false in CSS"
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
      content: "Article(s) > true or false in CSS"
    - property: og:description
      content: "true or false in CSS"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/blog.master.dev/true-or-false-in-css.html
prev: /programming/css/articles/README.md
date: 2026-11-06
isOriginal: false
author:
  - name: Preethi Sam
    url: https://blog.master.dev/author/preethisam/
cover: https://blog.master.dev/wp-json/social-image-generator/v1/image/11742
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
  name="true or false in CSS"
  desc="CSS doesn’t have a boolean type, but it does have the true and false keywords. Register a custom property that only accepts them, flip it with :has(), and container style queries turn messy :checked selector combinations into readable conditions."
  url="https://blog.master.dev/true-or-false-in-css/"
  logo="https://blog.master.dev/favicon.ico"
  preview="https://blog.master.dev/wp-json/social-image-generator/v1/image/11742"/>

CSS has boolean values and logic, just not in the way we might expect. While a native boolean data type might still appear one day, we can use boolean principles today for programming logic and flags. Let’s see how.

**A boolean data type represents one of two values.** For example: on or off, 0 or 1, and, most commonly, true or false.

---

## The Keywords

Both the `true` and `false` keywords are available in CSS. You might’ve come across them while working with `@property`, where the `inherits` configuration is set to either `true` or `false`.

```css
@property --myProperty {
  /* ... */
  inherits: true; /* or false */
}
```

Now that we have the keywords, we just need a way to store and use them freely. CSS custom properties, also known as CSS variables, are good for that.

```css
--isTrueOrFalse: true; /* or false */
```

Let’s tighten up that declaration by [<VPIcon icon="fa-brands fa-firefox"/>registering the custom property](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Properties_and_values_API/Registering_properties) `--isTrueOrFalse`, and make it hold only one of those keywords. This is possible since the `@property` rule, used to create registered custom properties, accepts keyword syntaxes:

```css
@property --isTrueOrFalse {
  /* Accepts either true or false */
  syntax: "true | false";
}
```

Next, you provide an initial value.

```css
@property --isTrueOrFalse {
  syntax: "true | false";
  /* Default value is false */
  initial-value: false;
}
```

I want to constrain this further and stop `--isTrueOrFalse` from being inherited.

```css
@property --isTrueOrFalse {
  syntax: "true | false";
  initial-value: false;
  /* Cannot be inherited */
  inherits: false;
}
```

`--isTrueOrFalse` is now **a registered custom property that holds `true` or `false`, with the default being `false`, and is not inheritable**. This is not a real boolean type, but it emulates one well enough for our purpose.

We can use `--isTrueOrFalse` for conditional styling like this:

```css
@container style(--isTrueOrFalse: true) {
  /* style declarations */
}
```

Let’s take this up for a test drive.

---

## An Example

We’ve got a set of bag products which need to be filtered by type: backpack, or duffel bag, or both.

```xml
<!-- the controls to filter the bags -->
<ul id="controlsList">
  <li>
    <input type="checkbox" id="isBackpack">
    <label for="isBackpack">Backpacks</label>
  </li>
  <li>
    <input type="checkbox" id="isDuffel">
    <label for="isDuffel">Duffel bags</label>
  </li>
</ul>

<!-- the bags -->
<ul id="productsList">
  <!-- list of bags -->
</ul>
```

There are two checkboxes. They should work like this: checking ‘Backpacks’ filters all the products down to only backpacks, the other only duffel bags, and when both are checked, both backpacks and duffel bags are shown while the remaining bags are removed.

### The Registered Custom Properties

Instead of listing out combinations for which of the checkboxes is `:checked` or `:not(:checked)` and bloating the selectors, we can substitute them with `true` or `false` for easier implementation.

As I mentioned before, unregistered custom properties also work, but I’m going to set up registered custom properties **for type safety, performance, and avoiding inheritance**.

```css
@property --isBackpack {
  syntax: "true | false";
  inherits: false;
  initial-value: false;
}
@property --isDuffel {
  syntax: "true | false";
  inherits: false;
  initial-value: false;
}
```

By default, these are `false`. **When the filter controls are checked, we set these properties to `true` in an ancestor element.** You can choose any suitable ancestor for this. I’m going with `:root`.

```css
:root {
  &:has(#isBackpack:checked) { --isBackpack : true; }
  &:has(#isDuffel:checked)   { --isDuffel: true; }
}
```

Since we’ll be querying these registered custom properties in a deeper descendant, we give `:root` a container name to be referenced in the query.

```css
:root {
  container-name: root;
  &:has(#isBackpack:checked) { --isBackpack : true; }
  &:has(#isDuffel:checked)   { --isDuffel: true; }
}
```

::: note

Assigning a container name won’t be necessary if the custom properties were either set in a direct parent of the element where the container query is used, or if they were inheritable.

:::

### The Container Queries

In `#productsList`, where all the bags are present, we have to **hide some of the bags based on which checkbox, or if both, are selected.**

`@scope` is not necessary here, but I’ll use it to isolate the `<li>` elements inside `#productsList`.

```css
@scope(#productsList) {
  /* When both backpacks and duffel bags filters are applied */
  @container root style(--isBackpack: true) and style(--isDuffel: true) {
    /* Remove all bags except backpacks and duffel bags */
    li:not(.backpacks, .duffels) { display: none; }
  }
  /* When backpacks filter is applied and not duffel bags */
  @container root style(--isBackpack: true) and style(--isDuffel: false) {
    /* Remove all bags except backpacks */
    li:not(.backpacks) { display: none; }
  }
  /* When duffel bags filter is applied and not backpacks */
  @container root style(--isBackpack: false) and style(--isDuffel: true) {
    /* Remove all bags except duffel bags */
    li:not(.duffels) { display: none; }
  }
}
```

The `@container` style queries check the root element’s `--isBackpack` and `--isDuffel` values. Based on the `true` and `false` combo, a selective group of bags is removed from the product grid.

<CodePen
  link="https://codepen.io/rpsthecoder/pen/01a1728b-b05b-76d5-8c08-26635df53d6f"
  title="true or false in CSS"
  :default-tab="['css','result']"
  :theme="dark"/>

The `true` and `false` keywords provide a clear indication of the states of the filter controls, and using them in the style query maintains that clarity in the **combined state of the controls**.

Similar use cases can benefit from the `true` and `false` keywords that can be saved in a custom property that’s either registered or not. I recommend registered.

In a nutshell, **the keywords `true` and `false` can build quick-to-understand expressions for container queries and make compound conditions more comprehensible.**

```component VPCard
{
  "title": "Comparing Values With CSS progress()",
  "desc": "The new CSS progress() function maps a given value to a range. Super useful for responsive layouts, responsive typography, and fun tricks. ",
  "link": "https://chanhi2000.github.io/bookshelf/blog.master.dev/comparing-values-with-css-progress.html",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

```component VPCard
{
  "title": "Is Declaring Types for CSS Custom Properties with @property a Best Practice?",
  "desc": "Should registering custom properties with @property just be something you always do? Let's look at when it's actually required, what you get for it, and the foot guns that come along for the ride.",
  "link": "https://chanhi2000.github.io/bookshelf/blog.master.dev/is-declaring-types-for-css-custom-properties-with-property-a-best-practice.html",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

[![typewriter keys](https://i0.wp.com/blog.master.dev/wp-content/uploads/2024/06/pexels-photo-938165.jpeg?fit=1200%2C760&quality=89&ssl=1&resize=350%2C200)](https://blog.master.dev/testing-types-in-typescript/ "Testing Types in TypeScript")

#### [**Testing Types in TypeScript**](/blog.master.dev/testing-types-in-typescript.md# "Testing Types in TypeScript")

This post explores advanced TypeScript utilities for testing and verifying type correctness, akin to unit testing without extra setup.

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "true or false in CSS",
  "desc": "CSS doesn’t have a boolean type, but it does have the true and false keywords. Register a custom property that only accepts them, flip it with :has(), and container style queries turn messy :checked selector combinations into readable conditions.",
  "link": "https://chanhi2000.github.io/bookshelf/blog.master.dev/true-or-false-in-css.html",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```
