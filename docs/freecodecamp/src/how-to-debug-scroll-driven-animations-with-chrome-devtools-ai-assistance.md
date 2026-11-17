---
lang: en-US
title: "How to Debug Scroll-Driven Animations with Chrome DevTools AI assistance"
description: "Article(s) > How to Debug Scroll-Driven Animations with Chrome DevTools AI assistance"
icon: fa-brands fa-css3-alt
category:
  - CSS
  - AI
  - LLM
  - Article(s)
tag:
  - blog
  - freecodecamp.org
  - css
  - ai
  - artificial-intelligence
  - llm
  - large-language-models
head:
  - - meta:
    - property: og:title
      content: "Article(s) > How to Debug Scroll-Driven Animations with Chrome DevTools AI assistance"
    - property: og:description
      content: "How to Debug Scroll-Driven Animations with Chrome DevTools AI assistance"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/freecodecamp.org/how-to-debug-scroll-driven-animations-with-chrome-devtools-ai-assistance.html
prev: /programming/css/articles/README.md
date: 2026-12-09
isOriginal: false
author:
  - name: Ophy Boamah
    url: https://freecodecamp.org/news/author/CodeHemaa/
cover: https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/4d23b9eb-fc69-420f-8fce-e6fe7f7c7799.png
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
  "title": "LLM > Article(s)",
  "desc": "Article(s)",
  "link": "/ai/llm/articles/README.md",
  "logo": "/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

[[toc]]

---

<SiteInfo
  name="How to Debug Scroll-Driven Animations with Chrome DevTools AI assistance"
  desc="As a web developer, you've likely been asked if you can make certain elements animate as users scroll your website. In the past, you would normally use a JavaScript library to do this. But now you can"
  url="https://freecodecamp.org/news/how-to-debug-scroll-driven-animations-with-chrome-devtools-ai-assistance"
  logo="https://cdn.freecodecamp.org/universal/favicons/favicon.ico"
  preview="https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/4d23b9eb-fc69-420f-8fce-e6fe7f7c7799.png"/>

As a web developer, you've likely been asked if you can make certain elements animate as users scroll your website. In the past, you would normally use a JavaScript library to do this. But now you can use one CSS property to achieve this same effect.

If you ask your coding assistant to help with this, though, it'll almost certainly try to use a JavaScript scroll listener. But you've heard that CSS can do this now, so you ask it specifically for the CSS version. The result is a short, clean piece of CSS code...that does nothing.

And as is classic with CSS, there's absolutely no warning or error in the console to show it's broken. The elements just ignore the scroll somehow.

This is usually where developers give up out of frustration and go back to using JavaScript. But it doesn't have to be like that, because the fix is sometimes just a single thing, and you only need to know where to look.

In this article, you'll learn how scroll-driven animations work, how to prompt your AI assistant so it gets it right, and how to debug when it does not. You'll also learn to use Chrome DevTools’ built-in AI assistance as we debug a small demo together: My Web Platform Awards 2026.

::: note Prerequisites

You'll need the latest version of Chrome, some familiarity with Chrome DevTools, and some basic HTML and CSS knowledge (including how CSS animations and `@keyframes` work).

:::

---

## Why Do AI Assistants Still Use JavaScript for Scroll Animations?

Even though scroll-driven animations shipped in Chrome and Microsoft Edge in 2023 and Safari 26 in 2025, they became baseline only in October 2026 after becoming available in Firefox 159. Before that, for over a decade, JavaScript was the only way to create scroll animations. That's the data AI models learned from.

In the past, if you asked an AI assistant for a scroll effect, you would often get something like the below:

```js
// ❌ The classic: JavaScript watching every scroll event
window.addEventListener('scroll', () => {
  document.querySelectorAll('.card').forEach((card) => {
    const rect = card.getBoundingClientRect(); // measure where the card is
    const progress = Math.min(Math.max(1 - rect.top / window.innerHeight, 0), 1);
    card.style.opacity = progress; // update it by hand
  });
});
```

It works, until you start to make sense of the code. Think of the main thread as one waiter running a whole restaurant. Every time the page scrolls, the **scroll listener** rings the bell and the waiter drops everything, loops through all the tables (`forEach`), measures where each card is sitting (`getBoundingClientRect()`), and turns its lamp up or down by hand (`card.style.opacity`).

On a quiet night, you might not see any issues with this. Until you realize that the same waiter is also taking orders (your click handlers) and clearing plates (rendering). So on a busy night (busy page or a mid-range phone), your lamps start lagging behind your scrolling.

What about Intersection Observer, you might wonder? It’s great for knowing when something crosses a line, but not for following every pixel of your scroll. (For reveals that only happen once, there’s a separate feature called scroll-triggered animations. It starts a regular animation when an element reaches a scroll position, instead of following your scrolling. It’s only in Chrome and Edge 146 so far.)

Fortunately, the browser can now do this by itself.

---

## What Are CSS Scroll-Driven Animations?

A scroll-driven animation is a regular CSS animation where the scrollbar (not the clock), decides how far along it is.

As of October 2026, they’re baseline newly available, which means they work in the latest version of every major browser.

![](https://cdn.hashnode.com/uploads/covers/5ffe33cfc162d710c9b13484/a17a0878-297e-445d-8e7b-2671171d3ef6.png)

Think of a video. A regular animation is a video just moving ahead with time. A scroll-driven animation is the same video, but you're dragging the scrubber (the progress bar handle you drag to move forward or backward in a video), and the page's scrollbar acts as that scrubber. Scroll down to play, scroll up to rewind, and stop to freeze.

![A YouTube video player showing a red arrow pointing to the red circle on the progress bar, labeled Video Scrubber](https://cdn.hashnode.com/uploads/covers/5ffe33cfc162d710c9b13484/cbe9fcdf-cea3-4371-92e5-e81724ac29e6.png)

Let’s see what that looks like in code. The code below shows a regular animation that grows a bar from nothing to full width over three seconds:

```css
/* Regular CSS animation: the clock decides the progress */
.progress-bar {
  transform-origin: left;
  animation-name: grow;
  animation-duration: 3s;
  animation-timing-function: linear;
  animation-timeline: auto; /* implicit default: the document's clock */
}

@keyframes grow {
  from { transform: scaleX(0); }
  to   { transform: scaleX(1); }
}
```

Every animation has a timeline, which tells it how far along it is. By default (`animation-timeline: auto`) that’s the clock, which is why you have to say how long the animation lasts.

Now the code below shows the scroll-driven version of the same animation. The keyframes and the linear easing (which keeps the animation moving at a steady, constant pace instead of speeding up or slowing down) stay the same.

But two things change: the duration disappears, because there’s nothing to count, and you give the `animation-timeline` property a value of `scroll()`:

```css
/* Scroll-driven version: the scrollbar decides the progress */
.progress-bar {
  position: fixed;
  inset: 0 0 auto 0;
  height: 6px;
  background: #4f46e5;
  transform-origin: left;

  animation: grow linear both;
  animation-timeline: scroll(); /* the scrollbar is now the clock */
}

@keyframes grow {
  from { transform: scaleX(0); }
  to   { transform: scaleX(1); }
}
```

That’s a reading progress bar with no JavaScript. You use `linear` easing so the animation moves at exactly the speed of your scroll.

Notice that `animation-timeline` comes *after* the `animation` shorthand. The `animation` shorthand resets any sub-properties you don't explicitly include in it, including `animation-timeline`. If you put `animation-timeline` first, the shorthand will overwrite it back to auto and your scroll `animation` won't run. Keep that detail in mind, because it'll come back when we talk about prompting.

### Two Timelines, Two Questions

CSS gives you two main timeline functions for scroll-driven animations, depending on what you want to track. Here's how they compare:

| **Timeline** | **The question it answers** | **Best for** |
| :---: | :--- | :--- |
| `scroll()` | "How far has this container been scrolled?" | Progress bars, parallax, header changes |
| `view()` | "Where is this element as it enters and leaves the visible area?" | Reveals, fade-ins, cards that react to position |

Think of `view()` like a stage: your element is an actor walking onto the stage, stopping to stand center stage, then walking off. `animation-range` picks which part of that walk the animation covers:

```css
.card {
  animation: reveal linear both;
  animation-timeline: view();
  animation-range: entry 0% entry 60%; /* run while the card walks on */
}
```

The keywords you'll use most are `entry`, `exit`, `cover` (the whole journey, the default), and `contain` (only while fully visible).

### Three Gotchas You Should Know

- **Named timelines only reach descendants.** You can name a timeline on one element (`view-timeline-name: --cards-timeline`) and use it on another (`animation-timeline: --cards-timeline`), but only the element and its descendants can see that name. Our demo uses one.
- **Fill modes matter.** An animation only applies its keyframes *during* its range. Use `backwards` to apply the first keyframe before the range starts, `forwards` to keep the last one after it ends, or `both`.
- **Performance.** Only `transform` and `opacity` animations can run on the compositor, which keeps them smooth when the main thread is busy. Animate `width` or `top` and the browser still does layout work.

---

## How to Prompt AI for CSS Scroll-Driven Animations (with Modern Web Guidance)

Modern Web Guidance (MWG) is a set of skills from the Chrome team that gives your coding agent current web platform guidance and browser support data (1.0 came out in October 2026). I covered the setup in [**my Modern Web Guidance article**](/freecodecamp.org/how-to-stop-your-ai-coding-agent-from-writing-outdated-code-with-modern-web-guidance.md), but here’s the short version:

```sh
npx modern-web-guidance@latest install
```

MWG has a guide for scroll entry and exit effects, so your agent picks up rules like declaring `animation-timeline` *after* the `animation` shorthand (which would otherwise reset it), animating only `transform` and `opacity`, and respecting reduced motion.

It also taught me a stricter feature check, one that filters out browsers with only partial support:

```css
/* ❌ Before */ @supports (animation-timeline: view()) { ... }

/* ✅ After: what Modern Web Guidance recommends */ @supports ((animation-timeline: view()) and (animation-range: entry)) { ... } 
```

MWG covers the platform while your prompt covers your page. Here’s the prompt I used. The last line is one I added afterwards, and I’ll explain why in a moment:

```md title="prompt"
Build a stack of award cards that pile up as you scroll, using CSS scroll-driven animations only. No JavaScript.

- Each card sticks to the top, and earlier cards shrink slightly as new ones stack on top

# I added this line afterwards
- Do not add overflow: hidden, auto, or scroll to any ancestor of the animated or sticky elements. Use overflow: clip instead 
```

I ran everything above the last line twice (with a note to put it all in one index.html), once in a fresh project and once with MWG installed. Both versions worked in Chrome, so this isn’t a broken versus fixed story. The difference is in the safety nets.

Without MWG, the agent wrote clean, JavaScript-free CSS, but with no feature check and no reduced-motion handling, so everything ran for everyone. With MWG, the animation lives inside the `prefers-reduced-motion` and `@supports` checks from the guide, and the sticky stack stayed outside them so older browsers still got the pile of cards.

So why that very specific last line? Both agents put `overflow-x: hidden` on `html` or `body`, where the browser passes it up to the viewport and it’s harmless. But if you put the same rule on a wrapper element, which is easy to do in a real project, everything just breaks. That’s the bug we’re about to fix.

---

## How to Debug a Broken Scroll-Driven Animation Step by Step

For the demo, we’re using **My Web Platform Awards 2026**. Five award cards should stick to the top as you scroll, with earlier cards shrinking back as new ones pile on. It's based on [<VPIcon icon="fas fa-globe"/>Bramus Van Damme's stacking cards demo](https://scroll-driven-animations.style/).

This year's winners: Container Queries (Lifetime Achievement), Modern Web Guidance (Best Supporting Role), Chrome DevTools for agents (Best Debugging Sidekick), MWG's extension skill (Best Extension Glow-up), and scroll-driven animations (Breakout Star of 2026).

Check out the [CODEPEN: Broken Awards stack (<VPIcon icon="fa-brands fa-codepen"/>`ophyboamah`)](https://codepen.io/editor/ophyboamah/pen/01a1d1b5-e9f4-71fb-b172-d8c53d4c5018). (Open this in Chrome and scroll.)

The cards don't stick and don't shrink. You get a plain list. Below is the CSS that we'll need to update this (the rest is in the CodePen above):

```css
.page {
  /* Stop the hero glow from causing a horizontal scrollbar */
  overflow-x: hidden;
}

.cards-stack {
  /* Every card watches this list as it scrolls past */
  view-timeline-name: --cards-timeline;
}

/* Each card sticks to the top, offset a little more than the one before it */
.card-item {
  position: sticky;
  top: var(--stack-top);
}

@media (prefers-reduced-motion: no-preference) {
  @supports ((animation-timeline: view()) and (animation-range: entry)) {
    @keyframes shrink-card {
      to { transform: scale(calc(1 - 0.04 * var(--reverse-index0))); }
    }

    .award-card {
      /* Shorthand first, then the timeline and range, so the shorthand can't reset them */
      animation: shrink-card auto linear forwards;
      animation-timeline: --cards-timeline;
      /* --start-range and --end-range are set in the full CodePen */
      animation-range: exit-crossing var(--start-range) exit-crossing var(--end-range);
    }
  }
}
```

The shorthand comes before the timeline. It only animates `transform`. So what's wrong? (**Hint**: look for the rule someone added to be helpful.)

To track down the bug, we're going to use Chrome DevTools, combining the Styles pane, the Console, and Chrome's built-in AI assistance panel to ask questions about the page and verify what the browser is actually doing.

### Before You Start

Make sure you turn on AI assistance. In DevTools settings, find the AI innovations section and enable AI assistance. You’ll need to be signed in to Chrome, and availability depends on your region and age. Menu names vary by Chrome version, so check the [<VPIcon icon="fa-brands fa-chrome"/>DevTools AI assistance docs](https://developer.chrome.com/docs/devtools/ai-assistance) if yours differ.  

::: warning

What you share with AI assistance goes to Google, so check the privacy notice in DevTools before using it on private code.

![A GIF showing how to turn on AI assistance on the Chrome DevTools](https://cdn.hashnode.com/uploads/covers/5ffe33cfc162d710c9b13484/8af8120c-756a-427b-99ca-605316e7c774.gif)

:::

### Step 1: Check the Styles Pane

Right-click the first award card and choose **Inspect**. In the Elements panel, select the `<article class="award-card">` line, not the `<li>` around it.

In the **Styles** pane, find `animation-timeline: --cards-timeline`. It sits inside the `@media` and `@supports` blocks. Is it there, and not crossed out? Crossed out or missing means a typo or an old browser.

![A screenshot showing the elements and styles panels of the Chrome DevTools](https://cdn.hashnode.com/uploads/covers/5ffe33cfc162d710c9b13484/775d94c7-c28b-47a0-a724-cb1d8b54c8cd.png)

Here it’s fine, which means the browser understood the CSS. (The Console has no errors either because CSS never throws them.) The problem is somewhere else then.

### Step 2: Ask DevTools AI for a Lead

With the `<article class="award-card">` selected, open the AI assistance panel. Check that it shows the card as its context since the AI only sees what you select. A vague prompt gets a vague answer, so give it the symptoms (**Prompt 1**):

```md title="prompt"
This element uses a named view timeline (--cards-timeline) but never
animates when I scroll, and its sticky parent doesn't stick either.
Which scroll container are they attached to, and why isn't it scrolling?
```

It found the right suspect straight away: `div.page` is the scroll container, and it can’t scroll, because its `scrollHeight` equals its `clientHeight`. It also explained why both effects broke together (sticky elements and view timelines both depend on the nearest scroll container).

![A screenshot showing the Chrome DevTools AI assistant's first response in chat](https://cdn.hashnode.com/uploads/covers/5ffe33cfc162d710c9b13484/7ddf6de5-1bf5-4c01-b8b6-1699a82db637.png)

But it never said *why* `.page` was a scroll container, and it suggested giving `.page` a fixed height. That would move your page’s scrollbar into a box. Ironically, its answer even included the rule that solves the case: that is, no ancestor between a sticky element and its scroller should have `overflow: hidden`. It just never checked `.page` against it.

So I asked a follow-up (**Prompt 2**):

```md title="prompt"
I never set overflow-y on .page. Why is it a scroll container?
```

It read the computed value correctly (`overflow-x: hidden`, `overflow-y: auto`), then guessed: maybe an external stylesheet, a CSS reset, or a framework like Tailwind. None of those apply here. The “external stylesheet” was just CodePen serving my own CSS, which the AI said it couldn’t read. When the AI can’t see the evidence, it fills the gap with plausible guesses.

![A screenshot showing the Chrome DevTools AI assistant's second response in chat](https://cdn.hashnode.com/uploads/covers/5ffe33cfc162d710c9b13484/4eea9105-378e-43fb-bbd9-c693492c3705.png)

I wrote one more follow-up, this time stating what I wanted (**Prompt 3**):

```md title="prompt"
I don't want the page scrollbar moved into a box. Is there a way to
stop the horizontal overflow without making .page a scroll container?
```

This time it explained the real cause: when one axis isn’t visible, the browser promotes visible on the other axis to auto.

![A screenshot showing the Chrome DevTools AI assistant's third response in chat](https://cdn.hashnode.com/uploads/covers/5ffe33cfc162d710c9b13484/c2453dbd-ed33-40c4-8e8a-a8b98ff529b5.png)

It offered two fixes:

```css
/* The AI's main suggestion */
.page { overflow: visible; }

html, body {
  overflow-x: hidden;
  overflow-y: visible;
}

/* Its "modern alternative" */
.page {
  overflow-x: clip;
  overflow-y: visible;
}
```

There are two good lessons in these three prompts: telling the AI your constraint (“don’t move my scrollbar”) got a much better answer than asking it to fix things. But which of those two fixes actually works? Instead of taking the AI's word for it, check both in DevTools.

### Step 3: Check the AI’s Work in DevTools

Every scroll timeline attaches to the nearest scroll container. Let’s ask the browser directly which one it picked. With the `<article class="award-card">` selected, run this in the Console:

```js
$0.getAnimations()[0].timeline.source
```

`$0` is the element you've selected, and `source` is the scroller its timeline is attached to. You’d expect the page itself (`<html>`). Instead, it returns `<div class="page">`. The AI’s lead was right.

![A screenshot showing the Chrome DevTools console results after running a JS code](https://cdn.hashnode.com/uploads/covers/5ffe33cfc162d710c9b13484/b4905830-ca8c-4aea-9ae0-9680a6a0170f.png)

  
What to note when running this in CodePen: the preview lives inside an iframe, which can make `$0` come back `undefined`. In CodePen 2.0, collapse the code panels and maximize the Preview pane to fullscreen, then inspect the card again. Selecting the card again after that is important, because `$0` only updates when you select an element.

Here’s the analogy: you’ve tied your animation to a rope, expecting the other end to be attached to the scrollbar. Instead, it’s tied to a fence post. You can pull the page up and down all day, and the fence post never moves.

So why is `.page` a scroller at all? Select the `<div class="page">` line and open the Computed tab. `overflow-y` says `auto`, just as the AI said, and the Styles pane shows no `overflow-y` rule anywhere. No reset and no framework. Just `overflow-x: hidden`. So `.page` became a scroll container that never scrolls, because it grows to fit its content.

And `position: sticky` uses the same nearest scroll container, which is why the cards stopped sticking too. That single line of CSS broke both effects.

Now test the AI’s main suggestion before trusting it. In the CodePen CSS, swap the `.page` rule for the AI’s `html`, `body` version, select the card again, and rerun the Console check. It returns `<body>`. The bug didn’t go away, it just moved up one level. Overflow on `body` only gets passed up to the viewport when `html` has no overflow rule of its own, and the AI’s fix gave `html` one. So `body` became the new fence post.

### Step 4: Apply the Fix

The AI’s “modern alternative” was the real fix. The goal behind the original overflow rule was right too: the hero’s gold glow pokes out past the right edge of the page, and without any rule, every screen gets a 160px sideways scroll. The tool was wrong. `overflow: clip` clips the same way, without creating a scroll container.

```css
/* ❌ Before */
.page {
  overflow-x: hidden; /* secretly makes .page a scroll container */
}

/* ✅ After */
.page {
  overflow-x: clip; /* clips overflow without becoming a scroller */
}
```

Changing that single property (`clip`) is all that is needed to fix the bug.

Side note: the trap is a wrapper element. `overflow-x: hidden` on `html` or `body` is usually passed up to the viewport, so it doesn’t cause this bug. That’s where my agent put it, in both of my test runs. But it only works when `html` has no overflow rule of its own, which is exactly the condition the AI’s main fix broke.

### Step 5: Verify, Don't Assume

Reload the page, and you'll see the cards stick, stack, and shrink properly. Select the `<article class="award-card">` and run the Step 3 check again: it now returns `<html lang="en">`, the page’s real scroller.

“It looks like it works” has a habit of breaking on the next screen size, so always confirm with the tools.

![A GIF showing the fixed My Web Platform Awards scroll animation](https://cdn.hashnode.com/uploads/covers/5ffe33cfc162d710c9b13484/4f143cc2-37f6-4df8-a4d9-6b480ad4f979.gif)

---

## The Fixed Version

Here's how you can fix this, plus two safety nets that make the animation a nice bonus rather than something required:

```css
.page {
  overflow-x: clip; /* ✅ clips the glow without becoming a scroller */
}

.cards-stack {
  view-timeline-name: --cards-timeline; /* every card watches the whole list */
}

/* Sticky stays outside the checks: every browser gets the stack */
.card-item {
  position: sticky;
  top: var(--stack-top);
}

/* Only animate if the user is fine with motion
   AND the browser fully supports it */
@media (prefers-reduced-motion: no-preference) {
  @supports ((animation-timeline: view()) and (animation-range: entry)) {
    @keyframes shrink-card {
      to { transform: scale(calc(1 - 0.04 * var(--reverse-index0))); }
    }

    .award-card {
      animation: shrink-card auto linear forwards;
      animation-timeline: --cards-timeline;
      /* --start-range and --end-range are set in the full CodePen */
      animation-range: exit-crossing var(--start-range) exit-crossing var(--end-range);
    }
  }
}
```

[CODEPEN: Fixed Awards Stack](https://codepen.io/editor/ophyboamah/pen/01a1d243-835e-7af2-a86f-f329ac09a562)

On older browsers, or with reduced motion turned on, the cards still stack. They just don’t shrink. None of the content is hidden, and the layout stays intact.

::: important Why not a polyfill?

Modern Web Guidance advises against the `scroll-timeline` polyfill because it isn’t feature complete and has a lot of known issues. But for decorative effects like this one, progressive enhancement is the better choice. The page works across all browsers, while the shrinking effect acts as an enhancement for the supported ones.

:::

---

## Scroll-Driven Animation Debugging Checklist

When your scroll-driven animation does nothing:

1. Is the declaration valid? In the Styles pane, look for a crossed-out or missing `animation-timeline`.
2. Is `animation-timeline` after the `animation` shorthand? If not, the shorthand resets it.
3. Is the browser new enough? Test with `@supports ((animation-timeline: view()) and (animation-range: entry))`.
4. Which scroller is it attached to? Run `$0.getAnimations()[0].timeline.source` in the Console (or use [<VPIcon icon="fa-brands fa-google"/>Bramus Van Damme’s free Scroll-Driven Animations Debugger extension](https://chromewebstore.google.com/detail/scroll-driven-animations/ojihehfngalmpghicjgbfdmloiifhoce)). You want the page’s scrolling element (`html`), not a wrapper. If you get an error or `undefined`, the element you selected has no scroll-driven animation. Check you selected the animated element (not its parent), then go back to checks 1 and 2.
5. Does that scroller actually scroll? An ancestor with `overflow: hidden`, `auto`, or `scroll` becomes the scroller, even if it never scrolls. If you only wanted to clip content, switch to `overflow: clip`. This fixes broken `position: sticky` too. Watch out: putting overflow-x: hidden on both html and body turns body into the scroller.
6. Can the element see the timeline name? Named timelines only reach the element and its descendants. Use `timeline-scope` on a shared ancestor if you need to share one.
7. Is the fill mode right? If the animation jumps at the start, add `backwards`. If it snaps back at the end, add `forwards`.

Before you ship:

8. Are you animating `transform` and `opacity`? Animating `width` or `top` still triggers main-thread work.
9. Does the page still work with reduced motion turned on?

---

## Conclusion

It took a few years, but we can now animate on scroll on the web, without JavaScript. And even though AI assistants are catching up, for now they may still choose older patterns.

Yes, AI helped along the way here, but keep your own judgment too, and remember:

- AI only sees what it’s shown. When it couldn’t read my CSS, it guessed at resets and frameworks that weren’t there.
- It can be confidently wrong, especially on newer features. Treat its answer as a hypothesis.
- It may fix the symptom, not the cause. Its main fix moved the bug from .page to body. overflow-x: clip was the real answer even though it was an afterthought. Test every fix with the tool that found the bug.

A reliable approach is to let DevTools show you what the browser is really doing, use AI to help interpret those clues, and verify the final fix yourself.

When a scroll-driven animation does nothing, always remember to ask: **which scroller is it attached to?** It solves most of these bugs.

If you want to practise this, pick one scroll effect on your site that still uses JavaScript and replace it with CSS. Then break it on purpose by adding `overflow-x: hidden` to a wrapper, and use the checklist to find your way back. You’ll remember it far better than anything you read here.

::: info

Here are some helpful resources:

<SiteInfo
  name="Scroll-driven Animations"
  desc="A bunch of demos and tools to show off Scroll-driven Animations"
  url="https://scroll-driven-animations.style/"
  logo="https://scroll-driven-animations.style/favicon.svg"
  preview="https://scroll-driven-animations.style/social.jpg"/>

<SiteInfo
  name="Scroll-Driven Animations • Josh W. Comeau"
  desc="The new Animation Timeline API allows us to create dynamic scroll animations without any JavaScript! It’s honestly a very lovely API, and in this blog post, we’ll explore some of the super cool things we can do with it."
  url="https://joshwcomeau.com/animation/scroll-driven-animations/"
  logo="https://joshwcomeau.com/favicon.png"
  preview="https://joshwcomeau.com/images/og-scroll-driven-animations.png"/>

```component VPCard
{
  "title": "Get started with Chrome DevTools for agents  |  Chrome for Developers",
  "desc": "Get started with Chrome DevTools for agents",
  "link": "https://developer.chrome.com/docs/devtools/agents/get-started/",
  "logo": "https://gstatic.com/devrel-devsite/prod/vb4b03099cc75a4c275280b885e0c433ed42d1b2bf24a1b5034f63b17a1c1c826/chrome/images/favicon.png",
  "background": "rgba(26,115,232,0.2)"
}
```

```component VPCard
{
  "title": "How to Stop Your AI Coding Agent from Writing Outdated Code with Modern Web Guidance",
  "desc": "AI coding agents can save developers a lot of time – that is, until you open the output and realize they've written code like it's 2019. Ask an agent to build a tooltip, for example. The HTML looks po",
  "link": "/freecodecamp.org/how-to-stop-your-ai-coding-agent-from-writing-outdated-code-with-modern-web-guidance.md",
  "logo": "https://cdn.freecodecamp.org/universal/favicons/favicon.ico",
  "background": "rgba(10,10,35,0.2)"
}
```

:::

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "How to Debug Scroll-Driven Animations with Chrome DevTools AI assistance",
  "desc": "As a web developer, you've likely been asked if you can make certain elements animate as users scroll your website. In the past, you would normally use a JavaScript library to do this. But now you can",
  "link": "https://chanhi2000.github.io/bookshelf/freecodecamp.org/how-to-debug-scroll-driven-animations-with-chrome-devtools-ai-assistance.html",
  "logo": "https://cdn.freecodecamp.org/universal/favicons/favicon.ico",
  "background": "rgba(10,10,35,0.2)"
}
```
