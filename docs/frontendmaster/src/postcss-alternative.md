---
lang: en-US
title: "PostCSS Alternative"
description: "Article(s) > PostCSS Alternative"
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
      content: "Article(s) > PostCSS Alternative"
    - property: og:description
      content: "PostCSS Alternative"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/blog.master.dev/postcss-alternative.html
prev: /programming/css/articles/README.md
date: 2024-01-07
isOriginal: false
author:
  - name: Chris Coyier
    url: https://blog.master.dev/author/chriscoyier/
cover: https://blog.master.dev/wp-json/social-image-generator/v1/image/374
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
  name="PostCSS Alternative"
  desc="After I wrote up my Basic CSS Processing Setup that used Lightning CSS, Michael Bishop responded saying he uses PostCSS for essentially the same thing, with a forked repo demonstrating. I think Michael has a good point that PostCSS has a built-in watcher which simplifies the setup nicely. And postcss-preset-env is very similar in spirit, […]"
  url="https://blog.master.dev/postcss-alternative/"
  logo="https://blog.master.dev/favicon.ico"
  preview="https://blog.master.dev/wp-json/social-image-generator/v1/image/374"/>

After I wrote up my [**Basic CSS Processing Setup**](/blog.master.dev/fine-ill-use-a-super-basic-css-processing-setup.md) that used [<VPIcon icon="fas fa-globe"/>Lightning CSS](https://lightningcss.dev/), Michael Bishop [<VPIcon icon="fas fa-globe"/>responded](https://michaelbishop.me/article/postcss-superbasic-css-processing) saying he uses [<VPIcon icon="iconfont icon-github"/>`postcss/postcss`](https://github.com/postcss/postcss) for essentially the same thing, with [a forked repo (<VPIcon icon="iconfont icon-github"/>`miklb/simple-postcss-setup`)](https://github.com/miklb/simple-postcss-setup) demonstrating. I think Michael has a good point that PostCSS has a built-in watcher which simplifies the setup nicely. And [<VPIcon icon="fa-brands fa-npm"/>`postcss-preset-env`](https://npmjs.com/package/postcss-preset-env) is very similar in spirit, but you don’t get the bundling without another plugin, and you don’t get the minification. So like all things development: it’s a trade-off.

[![](https://i0.wp.com/blog.master.dev/wp-content/uploads/2024/09/infinity-light-streaks.png?fit=800%2C430&quality=80&ssl=1&resize=350%2C200)](https://blog.master.dev/infinity-in-css/ "Infinity in CSS")

#### [Infinity in CSS](https://blog.master.dev/infinity-in-css/ "Infinity in CSS")

Will Boyd covers how there is an infinity value baked into CSS. Never lose a z-index battle again, heh. I enjoyed little tidbits like how you can't animate to infinity because... ... there are no incremental values on the way to infinity. A fraction of infinity is still infinity. So…

[![](https://i0.wp.com/blog.master.dev/wp-content/uploads/2023/11/lightning-featured.png?fit=1000%2C500&quality=80&ssl=1&resize=350%2C200)](https://blog.master.dev/fine-ill-use-a-super-basic-css-processing-setup/ "Fine, I&#8217;ll Use a Super Basic CSS Processing Setup.")

#### [Fine, I’ll Use a Super Basic CSS Processing Setup.](https://blog.master.dev/fine-ill-use-a-super-basic-css-processing-setup/ "Fine, I&#8217;ll Use a Super Basic CSS Processing Setup.")

If you need a mini build process just for your CSS, Lightning CSS is a pretty good modern choice. That, plus a file watcher and live reloader offers pretty good DX.

[![](https://i0.wp.com/blog.master.dev/wp-content/uploads/2025/11/baseline-browserslist.jpg?fit=1200%2C720&quality=89&ssl=1&resize=350%2C200)](https://blog.master.dev/browserslist-baseline/ "Browserslist &amp; Baseline")

#### [Browserslist & Baseline](https://blog.master.dev/browserslist-baseline/ "Browserslist &amp; Baseline")

I saw Tony Conway & Jeremy Wagner's post on web.dev, Use Baseline with Browserslist, and I had a little play with it myself (saved live stream). Allow me to write down what I know and what I learned. So here's Browserslist1. Browserslist is the developer community at it's best. There…

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "PostCSS Alternative",
  "desc": "After I wrote up my Basic CSS Processing Setup that used Lightning CSS, Michael Bishop responded saying he uses PostCSS for essentially the same thing, with a forked repo demonstrating. I think Michael has a good point that PostCSS has a built-in watcher which simplifies the setup nicely. And postcss-preset-env is very similar in spirit, […]",
  "link": "https://chanhi2000.github.io/bookshelf/blog.master.dev/postcss-alternative.html",
  "logo": "https://blog.master.dev/favicon.ico",
  "background": "rgba(188,75,52,0.2)"
}
```
