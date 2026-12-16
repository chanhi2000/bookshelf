---
lang: en-US
title: "Early Days of Container Style Queries"
description: "Article(s) > Early Days of Container Style Queries"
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
      content: "Article(s) > Early Days of Container Style Queries"
    - property: og:description
      content: "Early Days of Container Style Queries"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/css-tricks.com/early-days-of-container-style-queries.html
prev: /programming/css/articles/README.md
date: 2022-10-12
isOriginal: false
author:
  - name: Geoff Graham
    url: https://css-tricks.com/author/geoffgraham/
cover: https://css-tricks.com/wp-content/uploads/2022/10/container-style-queries.png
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
  name="Early Days of Container Style Queries"
  desc="We're still in suuuuuper early days with container queries. Too early for broad browser support, but Chromium already supports it, Safari started supporting"
  url="https://css-tricks.com/early-days-of-container-style-queries"
  logo="https://css-tricks/favicon.svg"
  preview="https://css-tricks.com/wp-content/uploads/2022/10/container-style-queries.png"/>

We’re still in suuuuuper early days with container queries. Too early for broad browser support, but Chromium already supports it, Safari [**started supporting it in version 16**](/css-tricks.com/webkit-features-in-safari-16-0.md#), and Firefox is presumably [<VPIcon icon="fa-brands fa-firefox"/>not far behind](https://bugzilla.mozilla.org/show_bug.cgi?id=1744221).

Most early days conversations revolving around container queries usually compare the syntax to media queries.

```css
/* Stacked flex container */
.post {
  display: flex;
  flex-direction: column;
}

/* Change direction when viewport is 600px or wider */
@media(min-width: 600px) {
  .post {
    flex-direction: row;
  }
}
```

```css
/* Define the container */
.posts {
  container-name: posts;
  container-type: inline-size;
}

.post {
  display: flex;
  flex-direction: column;
}

/* Query the container's min-width */
@container posts (min-width: 600px) {
  /* Change styles when `posts` container is 600px or wider */
  .post {
    flex-direction: row;
  }
}
```

Both of these are making queries for `min-width: 600`. The difference is that the media query is looking at the viewport’s width to trigger those style changes while the container query is looking at the computed width of the `.posts` element. Sweet!

But after listening to [<VPIcon icon="iconfont icon-w3c"/>CSS Podcast Episode 59](https://thecsspodcast.libsyn.com/059-container-queries), Una and Adam poked at the future of container queries: **style queries**! The current working draft of the CSS Containment Module Level 3 spec [<VPIcon icon="iconfont icon-w3c"/>defines container style queries](https://w3.org/TR/css-contain-3/#container-style-query):

::: info "CSS Containment Module Level 3" *From W3C* (<VPIcon icon="iconfont icon-w3c"/><code>w3.org</code>)

> A container style query allows querying the [<VPIcon icon="iconfont icon-w3c"/>computed values](https://w3.org/TR/css-cascade-5/#computed-value) of the [<VPIcon icon="iconfont icon-w3c"/>query container](https://w3.org/TR/css-contain-3/#query-container). It is a boolean combination of individual style features ([<VPIcon icon="iconfont icon-w3c"/>`<style-feature>`](https://w3.org/TR/css-contain-3/#typedef-style-feature)) that each query a single, specific property of the query container.

```component VPCard
{
  "title": "5.2. Style Container Features | CSS Containment Module Level 3",
  "desc": "A container style query allows querying the computed values of the query container. It is a boolean combination of individual style features (<style-feature>) that each query a single, specific property of the query container. The syntax of a <style-feature> is the same as for a declaration [CSS-SYNTAX-3], and its query is true if the computed value of the given property on the query container matches the given value (which is also computed with respect to the query container), unknown if the property or its value is invalid or unsupported, and false otherwise. The boolean syntax and logic combining style features into a style query is the same as for CSS feature queries.",
  "link": "https://w3.org/TR/css-contain-3/#container-style-query",
  "logo": "https://w3.org/favicon",
  "background": "rgba(0,90,156,0.2)"
}
```

:::

But no examples on syntax just yet — only a brief description:

::: info "CSS Containment Module Level 3" *From W3C* (<VPIcon icon="iconfont icon-w3c"/><code>w3.org</code>)

> The syntax of a [<VPIcon icon="iconfont icon-w3c"/>`<style-feature>`](https://w3.org/TR/css-contain-3/#typedef-style-feature) is the same as for a [<VPIcon icon="iconfont icon-w3c"/>declaration](https://w3.org/TR/css-syntax-3/#declaration), and its query is true if the computed value of the given property on the query container matches the given value (which is also computed with respect to the query container), unknown if the property or its value is invalid or unsupported, and false otherwise. The boolean syntax and logic combining [<VPIcon icon="iconfont icon-w3c"/>style features](https://w3.org/TR/css-contain-3/#style-features) into a [<VPIcon icon="iconfont icon-w3c"/>style query](https://w3.org/TR/css-contain-3/#container-style-query) is the same as for [<VPIcon icon="iconfont icon-w3c"/>CSS feature queries](https://w3.org/TR/css3-conditional/#css-feature-queries). (See [<VPIcon icon="iconfont icon-w3c"/>@supports](https://w3.org/TR/css3-conditional/#at-ruledef-supports).)

```component VPCard
{
  "title": "5.2. Style Container Features | CSS Containment Module Level 3",
  "desc": "A container style query allows querying the computed values of the query container. It is a boolean combination of individual style features (<style-feature>) that each query a single, specific property of the query container. The syntax of a <style-feature> is the same as for a declaration [CSS-SYNTAX-3], and its query is true if the computed value of the given property on the query container matches the given value (which is also computed with respect to the query container), unknown if the property or its value is invalid or unsupported, and false otherwise. The boolean syntax and logic combining style features into a style query is the same as for CSS feature queries.",
  "link": "https://w3.org/TR/css-contain-3/#container-style-query",
  "logo": "https://w3.org/favicon",
  "background": "rgba(0,90,156,0.2)"
}
```

:::

So, yes, given time we should expect to pull off something like this:

```css
.posts {
  container-name: posts;
}

@container posts (background-color: #f8a100) {
  /* Change styles when `posts` container has an orange background */
  .post {
    color: #fff;
  }
}
```

That’s a pretty dumb example. One thing to note is that the `container-type` is no longer based on the container’s `inline-size` but by `style`. We could delcare that like so:

```css
.posts {
  container-name: posts;
  container-type: style; /* unnecessary */
}
```

…but [all container queries are `style` queries by default (<VPIcon icon="iconfont icon-github"/>`w3c/csswg-drafts`)](https://github.com/w3c/csswg-drafts/issues/7066#issuecomment-1163348533). Well. at least as it stands today. Miriam Suzanne has a nice [outline of the possible issues that might pop up (<VPIcon icon="iconfont icon-github"/>`w3c/csswg-drafts`)](https://github.com/w3c/csswg-drafts/issues/7066#issuecomment-1158184820) with that.

Where might querying a container’s styles come in handy? I don’t know yet! But my mind goes to a few places:

- **Custom property values:** We’ve seen custom properties used like state indicators, such as the [**DRY-switching method Ana covered a while back**](/css-tricks.com/dry-switching-with-css-variables-the-difference-of-one-declaration.md#). The value changes, and so do styles.
- **Alternate dark mode approach:** Instead of basing it all on a body class change that re-assigns custom property values, maybe we can change an entire color palette if, say, the body background changes color.
- **More complex query conditions:** Like, say, we want to apply styles when the `size` *and* `style` conditions for a container are met.

Una also mentioned in the CSS Podcast that container style queries could help prevent some awkward styling situations, like if we happen to have italicized text in an already italicized `blockquote`:

```css
blockquote {
  container-name: quote;
}

@container quote (font-style: italic) {
  em, i, q, address {
    font-style: normal;
  }
}
```

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "Early Days of Container Style Queries",
  "desc": "We're still in suuuuuper early days with container queries. Too early for broad browser support, but Chromium already supports it, Safari started supporting",
  "link": "https://chanhi2000.github.io/bookshelf/css-tricks.com/early-days-of-container-style-queries.html",
  "logo": "https://css-tricks/favicon.svg",
  "background": "rgba(17,17,17,0.2)"
}
```
