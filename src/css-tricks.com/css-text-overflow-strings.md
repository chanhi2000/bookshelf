---
lang: en-US
title: "Strings in text-overflow: A Win for Truncated Text!"
description: "Article(s) > Strings in text-overflow: A Win for Truncated Text!"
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
      content: "Article(s) > Strings in text-overflow: A Win for Truncated Text!"
    - property: og:description
      content: "Strings in text-overflow: A Win for Truncated Text!"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/css-tricks.com/css-text-overflow-strings.html
prev: /programming/css/articles/README.md
date: 2026-12-04
isOriginal: false
author:
  - name: Daniel Schwarz
    url: https://css-tricks.com/author/danielschwarz/
cover: https://css-tricks.com/wp-content/uploads/2018/04/ellipses-brackets.jpg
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
  name="Strings in text-overflow: A Win for Truncated Text!"
  desc="What does text-overflow: <string> do, exactly? Well, text-overflow: ellipsis adds an ellipsis (…) to the end of the line box, replacing however many characters it takes up."
  url="https://css-tricks.com/css-text-overflow-strings"
  logo="https://css-tricks/favicon.svg"
  preview="https://css-tricks.com/wp-content/uploads/2018/04/ellipses-brackets.jpg"/>

[<VPIcon icon="fa-brands fa-chrome"/>Chrome 157](https://chromestatus.com/release-notes/157#feature-6294595288825856) implemented `text-overflow: <string>` following Firefox 9, which was released in, uhhh… *2011*. [<VPIcon icon="fa-brands fa-apple"/>Safari 27.3 Beta](https://developer.apple.com/documentation/safari-release-notes/safari-27_3-release-notes#New-Features) has also shipped it, so we can expect it to be Baseline soon.

But what does `text-overflow: <string>` do, exactly? Well, `text-overflow: ellipsis` adds an ellipsis (`…`) to the end of the line box, replacing however many characters it takes up. This is unlike `text-overflow: clip` (the default value), which adds nothing.

```html
<!-- Block container -->
<div>This text is overflowing its container.</div>
```

```css
div {
  /* Size */
  inline-size: 170px;
  
  /* Prevent wrapping */
  white-space: nowrap;
  
  /* Hide any overflow */
  overflow-inline: hidden;
  
  /* Append string */
  text-overflow: "—";
}
```

<CodePen
  user="anon"
  slug-hash="rayYqPB"
  title="CSS text-overflow: <string> demo"
  :default-tab="['css','result']"
  :theme="dark"/>

First, the text must overflow a block container in its inline direction. That’s why I’ve declared `inline-size: 170px` in that last example, which, assuming that the `writing-mode` computes to `horizontal-tb`, determines the `width`.

Next, `white-space: nowrap` prevents text wrapping, causing overflow whenever there’s no room for the text in the inline direction. Yes, this means that `text-overflow` is for single-line text (for multi-line text, you want `[**line-clamp**](/css-tricks.com/almanac.md#properties/l/line-clamp/)`).

The `overflow` must be set to anything but `visible`.

And finally, `text-overflow: "—"` adds an em dash (`—`) to the end of the line box while truncating however many characters it takes up.

Note that the string can be blank (`text-overflow: ""`). This truncates any overflowing characters without replacing them, unlike the default `text-overflow: clip`, which can leave fractional characters behind.

<CodePen
  user="anon"
  slug-hash="xbdzPKb"
  title="CSS text-overflow: “” demo"
  :default-tab="['css','result']"
  :theme="dark"/>

---

## What should the string be?

The key is making it obvious that the text is truncated. We can, again, use an em dash as they’re are typically for interruptions and abrupt cut-offs of dialogue.

There’s `text-overflow: "…"`, but this is pretty much the same thing as `text-overflow: ellipsis`. However, `[…]` can be used to truncate quotes while signaling that it’s an editorial omission or design decision, not the end of the quoted text. If we want it to be clickable, something akin to `[read more]` (with the square brackets looking like a makeshift button) is a common format. However, the `text-overflow` string isn’t clickable, and since square brackets already mean something, I don’t recommend this format.

Other common bracketed interpolations include `[truncated]`, `[sic]`, `[snip]`, and `[excerpt]`, so `text-overflow: <string>` lends itself to more use cases than you might think.

Carets (`▾`) and chevrons (`⌄`) (yes, they’re strings) suggest expandability, but again, the `text-overflow` string isn’t clickable, so we can’t use it to unclip the overflowing text. However, we *can* make the element itself respond to `:hover` (or something):

```html
<div>Hover this container to reveal the full text.</div>
```

```css
div {
  /* Size */
  inline-size: 170px;

  &:not(:hover) {
    /* Prevent wrapping */
    white-space: nowrap;

    /* Hide any overflow */
    overflow-inline: hidden;

    /* Append string */
    text-overflow: "▾";
  }
}
```

It’s not animatable, though. Sorry, not even [**`@starting-style`**](/css-tricks.com/almanac-rules/starting-style.md).

<CodePen
  user="anon"
  slug-hash="yyMPRwr"
  title="CSS text-overflow: <string> demo (hover)"
  :default-tab="['css','result']"
  :theme="dark"/>

---

## There’s a two-value syntax too

Huh? For what?

Well, remember how [**`overflow`**](/css-tricks.com/almanac-properties/overflow.md) can be set to anything but `visible`? Well, if the container is scrollable (`overflow-inline: scroll`, for instance), the two-value syntax can add ellipses/strings to *both* ends:

```html
<!-- Block container -->
<div>Hey, scroll this container.</div>
```

```css
div {
  /* Size */
  inline-size: 170px;

  /* Prevent wrapping */
  white-space: nowrap;

  /* Hide any overflow, allow scrolling */
  overflow-inline: scroll;

  /* <inline-start> <inline-end> */
  text-overflow: "///" ellipsis;
}
```

`<inline-end>` is what appears *after* the text, whereas `<inline-start>` is what appears *before* it. So, as we can see in the demo below, an ellipsis appears at the end of the text if there’s more of it to see, and the three forward slashes (`///`) appears at the start of the text if there’s more of it to see. If the text is overflowing the container at both ends, we’ll see the ellipsis and `///` at the same time.

Only Firefox have implemented this two-value syntax:

<CodePen
  user="anon"
  slug-hash="ogZpzeQ"
  title="CSS text-overflow: <inline-start> <inline-end> demo"
  :default-tab="['css','result']"
  :theme="dark"/>

Elements that are being scrolled or focused elements with editable content fall back to `text-overflow: clip` so that users can see the text in full when trying to interact with it. However, this behavior can differ between browsers.

---

## Where to next?

`text-overflow: <string>` enables us to look beyond ellipses, towards custom strings that indicate *why* the text was truncated. Also, the single-value syntax respects [**`direction`**](/css-tricks.com/almanac-properties/direction.md), so it’s [<VPIcon icon="fa-brands fa-firefox"/>logical](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Logical_properties_and_values) too.

But that’s not all; we also have [<VPIcon icon="fa-brands fa-css3-alt"/>`text-overflow: fade()` and `fade`](https://drafts.csswg.org/css-overflow-4/#funcdef-text-overflow-fade) on the way. `text-overflow: fade(1em)` would begin fading the line `1em` from the end of the line box whereas `text-overflow: fade(10%)` would begin fading it `10%` from the end, and in any case be completely transparent by the end. `text-overflow: fade` does the same thing but allows the user agent to determine the value.

The `line-clamp` property is essentially the same as `text-overflow`, except that it’s for multi-line text. It can, however, only truncate the last line (not the first line), and it doesn’t seem as if it’ll support either `fade()` or `fade`.

Either way, once *all* of their features are supported by web browsers, I think `text-overflow` and `line-clamp` will become quite useful. [<VPIcon icon="iconfont icon-css-tricks"/>We’ve been playing with line-clamping for a long while now](https://css-tricks.com/tag/line-clamp/) and it’s nice to have new tricks for it.

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "Strings in text-overflow: A Win for Truncated Text!",
  "desc": "What does text-overflow: <string> do, exactly? Well, text-overflow: ellipsis adds an ellipsis (…) to the end of the line box, replacing however many characters it takes up.",
  "link": "https://chanhi2000.github.io/bookshelf/css-tricks.com/css-text-overflow-strings.html",
  "logo": "https://css-tricks/favicon.svg",
  "background": "rgba(17,17,17,0.2)"
}
```
