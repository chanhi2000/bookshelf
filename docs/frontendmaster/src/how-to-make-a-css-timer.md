---
lang: ko-KR
title: How to Make a CSS Timer
description: Article(s) > How to Make a CSS Timer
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
      content: Article(s) > How to Make a CSS Timer
    - property: og:description
      content: How to Make a CSS Timer
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/blog.master.dev/how-to-make-a-css-timer.html
prev: /programming/css/articles/README.md
date: 2024-05-29
isOriginal: false
author:
  - name: Preethi Sam
    url: https://blog.master.dev/author/preethisam/
cover: https://blog.master.dev/wp-json/social-image-generator/v1/image/2424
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
  name="How to Make a CSS Timer"
  desc="Let's look at using CSS as an efficient alternative to JavaScript for creating simple timers. We'll use modern CSS properties like @property, @keyframes, and pseudo-elements with counter() values."
  url="https://blog.master.dev/how-to-make-a-css-timer/"
  logo="https://blog.master.dev/favicon.ico"
  preview="https://blog.master.dev/wp-json/social-image-generator/v1/image/2424"/>

There are *times* when we can use a *timer* on websites. 😉

Perhaps we want to time a quiz or put pressure on a survey. Maybe we are just trying to making a dramatic countdown after a user has done something great like successfully booking a concert ticket. We could be trying to build a micro time management tool (think *Pomodoro*). Or it could just be an alternative to a spinner UI.

When those situations come up, I have no qualms employing JavaScript which is probably a more powerful tool for this sort of thing generally. And yet! CSS substitutes are just as fun and efficient when the simplest option is the best one. Some email clients these days are highly CSS capable, but would never run JavaScript, so perhaps that situation could be an interesting progressive enhancement.

Let’s take a look at what it takes to cook up a CSS timer. We’ll use some modern CSS tech to do it. The ingredients?

1. CSS Counters
2. @property
3. pseudo elements
4. @keyframes
5. A little Celtic sea salt to taste

To get started, [<VPIcon icon="fa-brands fa-codepen"/>fire up a (Code)Pen](https://pen.new/) and keep it warm. Below is the demo we’ll be working towards (later, I’ll show some stylized examples):

<CodePen
  user="anon"
  slug-hash="GRaZbBB"
  title="CSS Timer"
  :default-tab="['css','result']"
  :theme="dark"/>

There are three main requirements for our CSS Timer:

1. A number that can decrement from 5 to 0
2. A way to time five seconds, and decrement the number in each
3. A way to display the decreasing number on page

---

## The Number

For our first requirement, the update-able number, we’ll use [<VPIcon icon="fa-brands fa-firefox"/>`@property`](https://developer.mozilla.org/en-US/docs/Web/CSS/@property) to create a custom property that will hold a value of type `<integer>`.

::: note

[<VPIcon icon="fas fa-globe"/>Integer](https://britannica.com/science/integer) numbers can be zero, or a positive or negative whole number. If you want numbers with decimal points, use <number>, which holds a real number.

```css
@property --n {
  syntax: "<integer>";
  inherits: false;
  initial-value: 0;
}
```

:::

---

## The Counting

For tracking seconds, while decreasing the number, we go to [<VPIcon icon="fa-brands fa-firefox"/>`@keyframes`](https://developer.mozilla.org/en-US/docs/Web/CSS/@keyframes) animation.

```css
@keyframes count {
  from { --n: 5; }
  to   { --n: 0; }
}
```

The animation function is put to action with the [<VPIcon icon="fa-brands fa-firefox"/>`animation`](https://developer.mozilla.org/en-US/docs/Web/CSS/animation) property.

```css
.timer:hover::after {
  animation: 5s linear count;
}
```

Here’s what’s happening:

When we [<VPIcon icon="fa-brands fa-firefox"/>register a custom property](https://developer.mozilla.org/en-US/docs/Web/API/CSS_Properties_and_Values_API/guide#using_registered_custom_properties) for a specific value type, `<integer>`, `<percentage>`, or `<color>`, for instances, the browser knows that the property is created to work with that *specific* type of value.

With that knowledge the browser confidently updates the custom property’s value in the future, even throughout an animation.

That’s why our property `--n` can go from 5 to 0 within an animation, and since the animation is set for five seconds, that’s essentially **counting from five to zero over a period of five seconds**. Hence, a timer is born.

But there’s still the matter of printing out the counted numbers onto the page. If you hadn’t noticed earlier, I’d assigned the animation to a pseudo-element, and that should give you a clue for our next move — [<VPIcon icon="fa-brands fa-firefox"/>`content`](https://developer.mozilla.org/en-US/docs/Web/CSS/content).

---

## The Display

**The property, `content`, can display contents we have not yet added to the HTML ourselves**. We generally use this property for a variety of things, because this accepts a variety of values — images, strings, counters, quotation marks, even attribute values. It doesn’t, however, directly takes a number. So, we’ll feed it our number `--n` through [<VPIcon icon="fa-brands fa-firefox"/>`counter`](https://developer.mozilla.org/en-US/docs/Web/CSS/counter).

A counter can be set with either `counter-reset` or `counter-increment`. We’ll use [<VPIcon icon="fa-brands fa-firefox"/>`counter-reset`](https://developer.mozilla.org/en-US/docs/Web/CSS/counter-reset). This property’s value is a counter name and an integer. Since `counter-reset` doesn’t correctly process a CSS variable or custom property for an integer yet, but does accept [<VPIcon icon="fa-brands fa-firefox"/>`calc()`](https://developer.mozilla.org/en-US/docs/Web/CSS/calc), the `calc()` function becomes our Trojan Horse, inside of which we’ll send in `-–n`.

```css{4-5}
.timer:hover::after {
  animation: 5s linear count;
  animation-fill-mode: forwards; 
  counter-reset: n calc(0 + var(--n));
  content: counter(n);
}
```

That is:

1. Our animate-able number, `--n`, is first fed to `calc()` 
2. `calc()` is then fed to `counter()`
3. The `counter()` in turn is given to `content`, finally rendering `--n` on the page.

The rest is taken care of by the browser. It knows `--n` is an integer. The browser keeps up with animation changing this integer from 5 to 0 in five seconds. Then, because the integer is used in a `content` value, the browser displays the integer on the page as it updates.

At the end of the animation, the `animation-fill-mode: forwards;` style rule prevents the timer from reverting back to the initial `--n` value, zero, right away.

Once again, here’s the final demo:

<CodePen
  user="anon"
  slug-hash="GRaZbBB"
  title="CSS Timer"
  :default-tab="['css','result']"
  :theme="dark"/>

For design variants you can count up or down, or play with its appearance, or you can combine this with other typical loader or progress designs, like a [circular animation](https://smashingmagazine.com/2023/10/animate-along-path-css/).
<!-- TODO: /smashingmagazine.com/animate-along-path-css.md -->

<CodePen
  user="anon"
  slug-hash="XWwdLPK"
  title="CSS Timer"
  :default-tab="['css','result']"
  :theme="dark"/>

<CodePen
  user="anon"
  slug-hash="ExzxrWX"
  title="CSS Timer"
  :default-tab="['css','result']"
  :theme="dark"/>

At the time of writing, Firefox is the only missing browser support for `@property`, but they have [<VPIcon icon="fa-brands fa-google"/>announced an intent to ship](https://groups.google.com/a/mozilla.org/g/dev-platform/c/UhQSvl_v6xk/m/HngYYWOJBwAJ), so shouldn’t be long now. For support reference, here’s the [<VPIcon icon="iconfont icon-caniuse"/>caniuse.com page for `@property`](https://caniuse.com/mdn-css_at-rules_property).

CSS Custom Properties can also be set and updated in JavaScript. So, if at some point you would like to be able to update the property in JavaScript, just about with any other CSS property, you can do it using the [<VPIcon icon="fa-brands fa-firefox"/>`setProperty()`](https://developer.mozilla.org/en-US/docs/Web/API/CSSStyleDeclaration/setProperty) function. And if you wish to create a new custom property in JavaScript, that can be done with [<VPIcon icon="fa-brands fa-firefox"/>`registerProperty()`](https://developer.mozilla.org/en-US/docs/Web/API/CSS/registerProperty_static). The other direction, if you wanted to let JavaScript know a CSS animation has completed, you could listen for the [<VPIcon icon="fa-brands fa-firefox"/>`animationend`](https://developer.mozilla.org/en-US/docs/Web/API/Element/animationend_event) end event.

If you’re really into this sort of thing, also check out Yuan Chuan’s recent [<VPIcon icon="fas fa-globe"/>Time-based CSS Animations](https://yuanchuan.dev/time-based-css-animations) article.

[![Frontend to Fullstack Newsletter](https://i0.wp.com/blog.master.dev/wp-content/uploads/2024/05/newsletter.jpg?fit=1200%2C686&quality=89&ssl=1&resize=350%2C200)](https://blog.master.dev/frontend-to-fullstack-monthly-14-the-state-of-html-in-2024/ "Frontend to Fullstack Monthly #14 – The state of HTML in 2024")

#### [Frontend to Fullstack Monthly #14 – The state of HTML in 2024](https://blog.master.dev/frontend-to-fullstack-monthly-14-the-state-of-html-in-2024/ "Frontend to Fullstack Monthly #14 – The state of HTML in 2024")

We're back with Frontend to Fullstack Monthly #14 – new courses, updates, and all the industry's latest news! Frontend Masters Boost (From this Blog) This month, Boost welcomed new writers sharing essential tools, technology, and modern browser features: Sacha Greif, co-creator of the first-annual HTML survey stopped by to share interesting findings from the…

```component VPCard
{
  "title": "Firefox Goes CSS Modules",
  "desc": "Firefox 147 just came out, and the flagship developer feature is clearly anchor positioning support, bringing that ”to the baseline” as we're supposed to say these days. That rules, but I'm also very hyped about CSS module scripts. Remember, they are a way of importing a stylesheet in JavaScript, that is, the only decent way…",
  "link": "https://chanhi2000.github.io/bookshelf/blog.master.dev/firefox-goes-css-modules.html",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

```component VPCard
{
  "title": "Browser Support Tests in JavaScript for Modern Web Features",
  "desc": "Sometimes it's good to know when a browser feature is supported or not so you can do something. Perhaps load a polyfill or just choose a slightly different approach. This post looks at newish features in browsers and shows the test.",
  "link": "https://chanhi2000.github.io/bookshelf/blog.master.dev/browser-support-tests-in-javascript-for-modern-web-features.html",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "How to Make a CSS Timer",
  "desc": "Let's look at using CSS as an efficient alternative to JavaScript for creating simple timers. We'll use modern CSS properties like @property, @keyframes, and pseudo-elements with counter() values.",
  "link": "https://chanhi2000.github.io/bookshelf/blog.master.dev/how-to-make-a-css-timer.html",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```
