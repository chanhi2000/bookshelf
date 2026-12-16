---
lang: en-US
title: "Overshooting 1.0 in linear() for Fun and Profit"
description: "Article(s) > Overshooting 1.0 in linear() for Fun and Profit"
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
      content: "Article(s) > Overshooting 1.0 in linear() for Fun and Profit"
    - property: og:description
      content: "Overshooting 1.0 in linear() for Fun and Profit"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/blog.master.dev/overshooting-linear.html
prev: /programming/css/articles/README.md
date: 2026-12-16
isOriginal: false
author:
  - name: Chris Coyier
    url: https://blog.master.dev/author/chriscoyier/
cover: https://blog.master.dev/wp-json/social-image-generator/v1/image/12510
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
  name="Overshooting 1.0 in linear() for Fun and Profit"
  desc="The numbers in a linear() easing function don't have to stay between 0 and 1. We can get all springy/wobbly with more, but we can also accomplish classy, simple movements in an efficient way."
  url="https://blog.master.dev/overshooting-linear/"
  logo="https://blog.master.dev/favicon.ico"
  preview="https://blog.master.dev/wp-json/social-image-generator/v1/image/12510"/>

I was watching a talk by [<VPIcon icon="fas fa-globe"/>Jules Miocene](https://miocene.io/) in Amsterdam (a few years ago?!) where she was showing off how some of the extra fancy work she does can inform/enhance the more “practical” work she also does. One of those practical things was the [<VPIcon icon="fa-brands fa-gitlab"/>animated icons in GitLab’s design system](https://design.gitlab.com/product-foundations/iconography-animated/). Specifically, the “sidebar” icon. It’s a little icon you click that open/closes a sidebar and has a wee animation indicating what it’s doing. Here’s a video of it:

<VidStack src="videopress/Kk3HcuH0" />

A little rounded rectangle with another line down the left side indicating a sidebar layout. Clicking it animates that line a smidge to the right (and back) indicating it opening up. Clicking it again animates it to the left in a similar fashion.

The little vertical line in that icon moves when you click it*… barely.* It flicks to one side and settles. Click again and it flicks to the other side and settles. It’s a very subtle effect. Maybe you don’t even consciously notice it. But it’s nice!

This is [<VPIcon icon="fa-brands fa-gitlab"/>straight from GitLab’s source](https://gitlab.com/gitlab-org/gitlab-services/design.gitlab.com/-/blob/main/packages/gitlab-ui/src/components/base/animated_icon/animated_icon.scss):

```css
/* on state */
.gl-animated-icon-on .gl-animated-sidebar-line {
  translate: 1% 0;
  transition-timing-function: linear(0 0%, 5 60%, 1 100%);
}

/* off state */
.gl-animated-icon-off .gl-animated-sidebar-line {
  translate: -1% 0;
  transition-timing-function: linear(0 0%, 5 60%, 1 100%);
}
```

See that `5` in there, in the `linear()` “easing” function? Normally those numbers live politely between `0` and `1`. But they totally don’t have to. Let’s dig into that.

---

## A Quick Refresher on `lineear()`

The naming, `linear()`, frankly isn’t my favorite. It still kinda trips me up, because what you’re doing with it usually is almost the *opposite* of keyword usage. The `linear` *keyword* is the boring easing where the animation moves at a constant speed from start to finish. The `linear()` *function* is a way to draw any easing curve you want by plotting points on it. The browser connects those points with straight lines (that’s the “linear” part). Like a polygon, even though what you’re usually trying to do it more *curvy.* Whatever I’ll live.

Each “point” is an output value and, optionally, includes a percentage saying when in the duration that value should be hit. Here’s one that gets most of the way there quickly, then dawdles:

```css
.thing {
  transition: translate 0.5s linear(0, 0.8 30%, 1);
}
```

Think of `0` as “where the animation starts” and `1` as “where the animation ends”. So that’s saying: start at the start, be 80% of the way there when 30% of the time has passed, then use the remaining 70% of the time to finish the job. If you leave the percentages off, the points get spaced out evenly.

The usual pitch for `linear()` is that with enough points you can fake curves that `cubic-bezier()` can’t do, like a real bounce or a spring. Tools like [**Easing Wizard**](/blog.master.dev/easing-wizard.md) and the [<VPIcon icon="fas fa-globe"/>Linear Easing Generator](https://linear-easing-generator.netlify.app/) will spit out a `linear()` with 40 points in it that looks like a ball dropping on a table or whatever. Fake physics! It works in all the major browsers and has since late 2023.

<BaselineStatus featureid="linear-easing" />

---

## Nobody Said You Have to Stay Between 0 and 1

This is the fun that I elude to in the title.

If `1` means “the end value”, then `1.2` means “20% *past* the end value”. And `-0.2` means “20% back behind where we started”. The browser is cool with that. It just keeps going in the same direction (or the opposite one) and extrapolates.

Say you’re moving something from `0px` to `100px` with this easing:

```css
.thing {
  transition: translate 0.5s linear(0, 1.2 60%, 1);
}
```

At 60% of the way through the duration, the element is sitting at `120px`. Then it comes back and lands on `100px`. That’s an overshoot. It’s what makes things feel like they have a little weight and momentum, like they couldn’t quite stop in time.

Add more points that alternate above and below `1`, getting closer each time, and you’ve got a spring animation. Dip under `0` at the beginning and you’ve got a wind-up, like a cartoon character rearing back before running off. Do they make cartoons anymore? I digress. You could go buck wild with this:

```css
.bonkers {
  transition-timing-function: linear(
    0, 2.6 12%, -0.9 26%, 2 40%, -0.2 54%, 1.5 68%, 0.75 82%, 1
  );
}
```

Here’s a demo with a handful of these on button hovers, with the curve graphed out so you can see what’s happening. The dashed lines are `0` and `1`.

<CodePen
  user="chriscoyier"
  slug-hash="azWXMgK"
  title="Overshooting linear() easing: springy button hovers"
  :default-tab="['css','result']"
  :theme="dark"/>

To be fair to `cubic-bezier()`, it can overshoot too. Something like `cubic-bezier(0.34, 1.56, 0.64, 1)` goes past the end and comes back. But you only get the **_one_** overshoot, and you’re kinda dragging handles around hoping for the best. With `linear()` you say exactly how far past and exactly when, as many times as you like.

The problem with this demo is that it’s dumb (lol). You don’t need bouncy bouncy buttons (probably).

---

## Back to That Sidebar Icon

Now we can read the GitLab code properly. Here’s that timing function again:

```css
transition-timing-function: linear(0 0%, 5 60%, 1 100%);
```

Three points to look at. Start at the start, be *five times* past the end at 60%, then come back to the end. That’s a big ol’ overshoot. The transition is applied to that little line inside the icon. The styling of that line specifies the exact final states: `translate: -1% 0` when off and `translate: 1% 0` when on. The whole trip is 2% of a 16px icon, about a third of a pixel that you’d never see if that’s all the movement that it did.

Multiply that tiny trip by five, though, and the line kicks over about a pixel and a half (about… I think?) before settling back to basically where it started. **The overshoot *is* the animation.** The start and end values are just there to say which direction to flick. So clever, right?!

Here’s that exact icon (pretty much) with GitLab’s SVG and CSS, doing its job in a “real” layout. I doubled the size of the icon so the flick is a bit easier to see.

<CodePen
  user="editor/anon"
  slug-hash="01a27fbc-c40d-7dab-9706-d94b96147533"
  title="N/A"
  :default-tab="['css','result']"
  :theme="dark"/>

The line flicks in the direction the sidebar is going, just by virtue of it’s starting and ending positions with an overshoot. Closing nudges it left, opening nudges it right. And there are only three points in that `linear()`. You don’t need a 40-point physically accurate spring for something that’s over in like a few milliseconds.

---

## Use Cases That Aren’t Button Hovers

My demo up there uses button hovers because they’re easy to poke at, but honestly, a button that wobbles around when you hover it is not something I see in a lot of real products. The icon got me thinking about where overshooting actually earns its keep. I think the answer is: anywhere something *arrives*, *snaps into place*, or *gets thrown from one state to another*.

<CodePen
  user="editor/anon"
  slug-hash="01a27fbc-db57-7fa0-a6eb-0dbd1aec0a58"
  title="N/A"
  :default-tab="['css','result']"
  :theme="dark"/>

### Toggle Switches

An even more practical version of the sidebar icon of Julia’s is a toggle. The “knob” slides a touch too far and settles back. Kind of a classic.

```css
.knob {
  transition: translate 350ms linear(0, 1.15 50%, 0.97 78%, 1);
}
.switch input:checked + .track .knob {
  translate: 1.5rem 0;
}
```

If we used like `1.25` instead of `1.15`, it goes too far and the knob pokes out the side of the track. I’ll remind you about that at the end: your overshot element might need a little extra room.

### Menus, Popovers, and Dialogs

Things that appear out of nowhere are a great fit. Scaling a menu up from `0.85` to `1` is nice. Scaling it up slightly past `1` and then settling back to `1` is even nicer, if your app’s tone supports a bit of whimsey. The trick is to give each property its own easing, so the scale gets the overshoot while the opacity doesn’t.

```css
.menu {
  opacity: 0;
  scale: 0.85;
  transition:
    scale 150ms ease-in,
    opacity 150ms ease-in,
    display 150ms allow-discrete,
    overlay 150ms allow-discrete;
}
.menu:popover-open {
  opacity: 1;
  scale: 1;
  transition:
    scale 400ms linear(0, 1.3 40%, 0.94 70%, 1),
    opacity 150ms ease-out,
    display 400ms allow-discrete,
    overlay 400ms allow-discrete;

  @starting-style {
    opacity: 0;
    scale: 0.85;
  }
}
```

Notice the “leaving” state is a different, more boring transition. No need for the whimsey on the way out, methinks. The transition that runs is the one declared on the state you’re going *to*, so you can have a bouncy entrance and a no-nonsense exit.

### Badges and Counts

We’ve been doing all `transition` stuff, because I think it’s extra useful there, but all of this works in `@keyframes` animations too, since `animation-timing-function` takes the same values. A notification count that pops when it changes is a little fun.

```css
.badge {
  animation: pop 500ms linear(0, 1.5 30%, 0.85 55%, 1.08 78%, 1);
}
@keyframes pop {
  from { scale: 0; }
}
```

That keyframe animation is one line long. Up to you if you think that’s easier to look at and manage than a big list of % keyframes in the animation declaration itself with hand-picked scale values. Up to you really.

### 

A toast sliding in with a little overshoot is the same deal as the menu. The exit is where the other end of the scale gets interesting. Here are both directions:

```css
.toast {
  translate: 0 250%;
  transition: translate 400ms linear(0, -0.12 35%, 1);
}
.toast.show {
  translate: 0 0;
  transition: translate 450ms linear(0, 1.18 45%, 0.96 72%, 1);
}
```

On the way out, that `-0.12` means the toast first moves a bit in the “*wrong”* direction. It hops up slightly, then drops away. *Anticipation*, you’d call it if you were some animation intellectual. The wind-up before the pitch.

### More Ideas

- The underline or pill that slides between tabs when you change them.
- A dragged item snapping into its new spot when you drop it.
- A “like” heart that pops when you tap it.
- The chevron on an accordion rotating a little past 180° and back.
- Checkmarks, radio dots, and other bits of form controls that appear when selected.
- Icons with a moving part, like the sidebar GitLab icon we looked at at the start.

---

## Things to Watch Out For

**Overshoot needs room.** If the thing you’re animating is right up against an edge, going past the end means poking outside of the container getting maybe getting clipped by `overflow`. Maybe that’s fine. Maybe it causes a flash of a scrollbar and horribly sucks.

**Some properties have nowhere to go.** Opacity can’t be more than `1` or less than `0`, so an overshooting fade just hits the wall and sits there. Same with a `width` or `padding` heading toward zero, as there is no negative width. It’s doesn’t break but you won’t see anything bouncy. Transforms like `translate`, `scale`, and `rotate` are the overshooting GOATs.

**Careful with scale and zero.** Scale *can* go negative, and a negative scale is a mirror image. If you’re shrinking something to `scale: 0` with a springy easing, it’ll flip inside out for a moment on the way. Could be funny, but probably not.

**The size of the trip matters.** The numbers are multipliers of the distance traveled, not fixed amounts. A `1.2` on a 20px move is a cute 4px overshoot. A `1.2` on a full-screen drawer is a 200px blaster. Like in a `prefers-reduced-motion` situation, a few pixels of movement is probably fine, and 200px is definitely not fine. Speaking of which…

**Respect reduced motion.** Springy stuff is precisely the kind of motion some people have asked their operating system to turn off. If you just wanna nuke it, you can do:

```css
@media (prefers-reduced-motion: reduce) {
  .knob, .menu, .toast {
    transition-duration: 0s;
  }
}
```

High five to Julia, for sending me down this little path. I’ve had her talk stuck in my head, and written down as post idea, *for a super long time* and I’m really glad to fully get it out of my head.

[![white textile](https://i0.wp.com/blog.master.dev/wp-content/uploads/2024/11/pexels-photo-911738.jpeg?fit=1200%2C801&quality=89&ssl=1&resize=350%2C200)](https://blog.master.dev/delays-before-keyframe-animations-and-between-iterations/ "Delays Before @keyframe Animations and Between Iterations")

#### [**Delays Before @keyframe Animations and Between Iterations**](/blog.master.dev/delays-before-keyframe-animations-and-between-iterations.md# "Delays Before @keyframe Animations and Between Iterations")

There are no obvious CSS properties or values for making a @keyframe animation wait between iterations, or have a pause before starting. But Nils Riedmann cooked up a clever way to do it using linear() animation timing. I think this is cleaner than faking it with multiple benign keyframe steps.…

[![](https://i0.wp.com/blog.master.dev/wp-content/uploads/2025/01/easing-wizard.png?fit=1200%2C783&quality=80&ssl=1&resize=350%2C200)](https://blog.master.dev/easing-wizard/ "Easing Wizard")

#### [**Easing Wizard**](/blog.master.dev/easing-wizard.md# "Easing Wizard")

I've seen other websites for helping you generate cubic-bezier() values in CSS for animations and transitions, but Easing Wizard is the best. Importantly, it helps you with the newer linear() style timings as well, which are more powerful. All the different types, the presets, the customization options, the different styles…

[![](https://i0.wp.com/blog.master.dev/wp-content/uploads/2026/05/infinite-spinner.jpg?fit=1200%2C720&quality=89&ssl=1&resize=350%2C200)](https://blog.master.dev/how-to-control-infinite-css-animations-part-2-of-2/ "How to Control Infinite CSS Animations (Part 2 of 2)")

#### [**How to Control Infinite CSS Animations (Part 2 of 2)**](/blog.master.dev/how-to-control-infinite-css-animations-part-2-of-2.md# "How to Control Infinite CSS Animations (Part 2 of 2)")

This time we get into very smooth starts and stops for infinite animations using CSS. One of the tricks is layering on a transition on top of an animation.

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "Overshooting 1.0 in linear() for Fun and Profit",
  "desc": "The numbers in a linear() easing function don't have to stay between 0 and 1. We can get all springy/wobbly with more, but we can also accomplish classy, simple movements in an efficient way.",
  "link": "https://chanhi2000.github.io/bookshelf/blog.master.dev/overshooting-linear.html",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```
