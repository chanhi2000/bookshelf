---
lang: en-US
title: "How to Build a Retro Dashboard with WebDataRocks, Highcharts, and Pure CSS"
description: "Article(s) > How to Build a Retro Dashboard with WebDataRocks, Highcharts, and Pure CSS"
icon: fa-brands fa-css3-alt
category:
  - CSS
  - JavaScript
  - Article(s)
tag:
  - blog
  - freecodecamp.org
  - css
  - js
  - javascript
head:
  - - meta:
    - property: og:title
      content: "Article(s) > How to Build a Retro Dashboard with WebDataRocks, Highcharts, and Pure CSS"
    - property: og:description
      content: "How to Build a Retro Dashboard with WebDataRocks, Highcharts, and Pure CSS"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/freecodecamp.org/how-to-build-a-retro-dashboard-with-webdatarocks-highcharts-and-pure-css.html
prev: /programming/css/articles/README.md
date: 2026-12-07
isOriginal: false
author:
  - name: Daria Filozop
    url: https://freecodecamp.org/news/author/filozopdaria/
cover: https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/b6238f75-cd64-491c-ba68-63193cf2004e.png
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
  "title": "JavaScript > Article(s)",
  "desc": "Article(s)",
  "link": "/programming/js/articles/README.md",
  "logo": "/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

[[toc]]

---

<SiteInfo
  name="How to Build a Retro Dashboard with WebDataRocks, Highcharts, and Pure CSS"
  desc="Hi! I'm Daria, and I'm back with another data visualization pet project. In my previous tutorial, I built a university ranking dashboard that you can check out here. This time, I wanted to try somethi"
  url="https://freecodecamp.org/news/how-to-build-a-retro-dashboard-with-webdatarocks-highcharts-and-pure-css"
  logo="https://cdn.freecodecamp.org/universal/favicons/favicon.ico"
  preview="https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/b6238f75-cd64-491c-ba68-63193cf2004e.png"/>

Hi! I'm Daria, and I'm back with another data visualization pet project. In my previous tutorial, I built a university ranking dashboard that you can check out [**here**](/freecodecamp.org/build-an-interactive-ranking-system-using-react-and-data-viz-tools.md). This time, I wanted to try something more nostalgic: for example, what if a dashboard looked like an old 80s TV?

So, as you’ve probably guessed, in this tutorial we'll build a Game Sales Arcade. It'll be an interactive dashboard that explores the best-selling video games over the years. You can actually even flip through "channels" and switch chart styles.

Also, before we start, I want to note that most of the work here is CSS. Almost every visual detail is drawn without a single image, using only gradients and shadows. I'll explain each technique step by step so you can reuse them all together or separately in your own projects.

Hope this tutorial will be useful to you!

![](https://cdn.hashnode.com/uploads/covers/690da61ea51d4259bd4a849b/99c9abe0-7e8a-4834-82ba-be0faf05436d.gif)

::: note Prerequisites

- Basic HTML, CSS, and JavaScript knowledge. You don't need to be an expert, but you should feel comfortable with things like selectors, functions, and so on.
- A code editor or an online playground. I used JSFiddle, but I'm sure that CodePen or any local editor with a browser works just as well.

:::

---

## Tech Stack

[<VPIcon icon="fas fa-globe"/>WebDataRocks](https://webdatarocks.com/) is a free JavaScript pivot table component. It takes raw data and lets you aggregate, sort, or filter it. Note that it only works with datasets up to 1 MB. For the dataset that we'll use here, it's more than enough. But if you want to do it with a larger dataset, try using an enterprise solution like [<VPIcon icon="fas fa-globe"/>Flexmonster](https://flexmonster.com/).

[<VPIcon icon="fas fa-globe"/>Highcharts](https://highcharts.com/) is a charting library with a huge variety of charts and great customization options. And WebDataRocks provides [<VPIcon icon="fas fa-globe"/>an integration guide for Highcharts](https://webdatarocks.com/doc/js/integration-with-highcharts/), making it much easier to integrate the two. Note that Highcharts is free for personal and non-commercial projects, but I recommend checking its license if you plan to use it commercially.

We'll use this [<VPIcon icon="iconfont icon-kaggle"/>Video Game Sales dataset](https://kaggle.com/datasets/gregorut/videogamesales) from Kaggle here. It's important to mention that I trimmed it to stay comfortably within WebDataRocks' and JSFiddle's size limits.

---

## Step 1: Load the Libraries

First of all, let’s add these resources to the HTML document's `<head>`:

```html
<link href="https://cdn.webdatarocks.com/latest/webdatarocks.min.css" rel="stylesheet" />
<script src="https://cdn.webdatarocks.com/latest/webdatarocks.js"></script>
<script src="https://code.highcharts.com/highcharts.js"></script>
<script src="https://code.highcharts.com/modules/accessibility.js"></script>
<script src="https://cdn.webdatarocks.com/latest/webdatarocks.highcharts.js"></script>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323&display=swap" rel="stylesheet" />
```

---

## Step 2: Add the Structure of the Page

Next, add the header that displays the dashboard title and explains how to use it:

```html
<header>
  <h1>GAME SALES ARCADE</h1>
  <p> Press <kbd>◀</kbd> <kbd>▶</kbd> to change channel</p>
</header>
```

Now, the TV screen display that holds the channel number, title, and subtitle, and the `#chart` element, which is the empty container where Highcharts will render later.

```html
<div class="dashboard">
  <div class="tv">
    <div class="tv-frame">
      <div class="screen" id="screen">
        <canvas id="static-noise" width="160" height="120"></canvas>
        <div class="channel-info">
          <span id="channel-number">CH 01</span>
          <span id="channel-title"></span>
        </div>
        <div class="channel-description" id="channel-description"></div>
        <div id="chart"></div>
      </div>
    </div>
  </div>
  <!-- the pivot table panel -->
</div>
```

Now it’s time to add the pivot table panel, which is the second section inside `.dashboard` that we’ve just created.

```html
<section class="pivot-panel" aria-label="Pivot table">
  <div class="pivot-card">
    <div class="pivot-header">
      <h2>DATA</h2>
      <span class="pivot-subtitle" id="pivot-subtitle"></span>
    </div>
    <div class="pivot-box"><div id="pivot"></div></div>
  </div>
</section>
```

And now our page structure is already ready: a header with instructions, a TV whose frame holds the chart container, and a data panel right near it.

---

## Step 3: Setting Up the Layout

So now it’s time to style the shared parts of the page before the individual TV details. First, define the main colors as CSS custom properties.

```css
:root {
  --page-bg: #1b1220;
  --text: #f4ead8;
  --text-muted: #c9b99c;
  --screen-green: #7dffa6;
  --screen-bg: #0c1512;
  --tv-wood: #6b3f1f;
  --paper: #f6eedb;
}
```

After that, the next step is to apply the page background and body font.

```css
* { box-sizing: border-box; }
body {
  margin: 0;
  color: var(--text);
  font-family: "VT323", ui-monospace, monospace;
  font-size: 20px;
  line-height: 1.3;
  background: var(--page-bg);
  min-height: 100vh;
}
```

This wrapper aligns to the center the dashboard and prevents it from widening. CSS Grid places the TV and pivot table section side by side.

```css
.page { max-width: 1360px; margin: 0 auto; padding: 22px 16px 64px; }
.dashboard {
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr);
  gap: 28px;
  align-items: start;
}
```

---

## Step 4: Add the Retro Screen Effect

The TV panel and the frame surround the screen. Inside the TV panel, the screen uses a radial gradient to make the center appear brighter than the edges.

```css
.tv {
  position: relative;
  width: 100%;
  padding: 24px;
  border-radius: 30px;
  background: var(--tv-wood);
  box-shadow: 0 30px 60px rgba(0, 0, 0, .55);
}
.tv-frame {
  padding: 20px;
  border-radius: 26px;
  background: linear-gradient(160deg, #3b3b3d, #19191b);
}
.screen {
  position: relative;
  overflow: hidden;
  aspect-ratio: 4 / 3;
  min-height: 300px;
  border-radius: 48px / 38px;
  background: radial-gradient(ellipse at 50% 45%, #13231c, var(--screen-bg) 70%);
}
```

Also, I want to mention that the `border-radius: 48px / 38px` value may look quite unusual. It's called [<VPIcon icon="fa-brands fa-firefox"/>`aspect-ratio`](https://developer.mozilla.org/en-US/docs/Web/CSS/aspect-ratio). The first number controls how rounded the corners are horizontally, and the second controls them vertically, so it's not as scary as it may seem at first.

The gradient creates a pattern of dark, one-pixel lines with two-pixel spacing between them, producing a special effect. Note that `pointer-events: none` matters a lot here: the visual overlay shouldn't intercept clicks on the chart underneath it.

```css
.screen::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 3;
  pointer-events: none;
  background: repeating-linear-gradient(0deg, rgba(0, 0, 0, .26) 0 1px, transparent 1px 3px);
  animation: flicker 4s steps(40) infinite;
}
```

The second pseudo-element works in much the same way and adds a dark ring around the screen edge. Only its background is different:

```css
.screen::after {
  /* the same position, inset, and pointer-events as ::before */
  z-index: 4;
  border-radius: inherit;
  background: radial-gradient(ellipse at center, transparent 58%, rgba(0, 0, 0, .55) 100%);
}
```

Finally, .screen-content places the channel info and the chart on top of the screen. The chart takes all the remaining space.

```css
.screen-content {
  position: absolute;
  inset: 0;
  z-index: 1;
  display: flex;
  flex-direction: column;
  padding: 26px 36px 22px;
  color: var(--screen-green);
}
#chart { flex: 1; min-height: 0; }
```

---

## Step 5: Style the Data Panel

The pivot table needs a height defined so the grid can fill its container. The `overflow: hidden` rule clips the grid to the label's rounded corners.

```css
.pivot-panel {
  padding: 20px;
  border-radius: 10px 10px 4px 4px;
  background: linear-gradient(180deg, #9d9a92, #7f7c75);
}
.pivot-box { height: 520px; border-radius: 4px; overflow: hidden; }
#pivot { height: 100%; }
```

Next, scope cell colors to `#pivot` so the theme doesn't affect other elements.

```css
#pivot .wdr-grid-layout .wdr-cell {
  border-color: #e3d6b8 !important;
  color: #2a2118 !important;
  background: #fffaf0 !important;
}
```

---

## Step 6: Define the Data Measures

So now it's finally time for the JS code! The demo embeds its dataset in `getData()`. Each record has a game name, year, platform, genre, publisher, and sales values. The first object describes the type of each field, and every following object is one game. You can find the link for the full dataset above in the Tech Stack section.

```js
function getData() {
  return [
    { Name: { type: "string" }, Year: { type: "string" }, /* ... */ },
    { Name: "Wii Sports", Year: "2006", Platform: "Wii", Genre: "Sports", Publisher: "Nintendo",
      NA_Sales: 41.49, EU_Sales: 29.02, JP_Sales: 3.77, Other_Sales: 8.46, Global_Sales: 82.74 }
    // ...
  ];
}
```

Now it's important to talk about what the measure here is. In WebDataRocks, a measure is a value that the pivot table calculates for each group of data. Fields like Year or Genre decide how the data is grouped, and measures are the numbers added up in each group.

To define a measure, we use a measure object, which has a few properties:

- `uniqueName`: the measure's ID, which we can refer to later (for example, when sorting).
- `formula`: how the value is calculated.
- `caption`: the label that appears in the pivot table and the chart legend.
- `format`: the number format to apply. "millions" refers to a format we'll define later.

The measure objects shown in the code snippet below tell WebDataRocks which numeric field to sum when a slice groups the data:

```js
const regionSales = [
  { uniqueName: "North America", formula: "sum('NA_Sales')", caption: "North America", format: "millions" },
  // …
];
```

We also need a measure for global sales, built the same way, and a rule that sorts the table from the highest to the lowest global sales.

```js
const globalSales = { uniqueName: "Global", formula: "sum('Global_Sales')", caption: "Global", format: "millions" };

const highestSalesFirst = {
  column: { type: "desc", tuple: [], measure: "Global" }
};
```

---

## Step 7: Set Up the Channels

The charts use a palette that contains five colors. You can of course choose other ones if you like them better.

```js
const chartColors = ["#3987e5", "#d95926", "#199e70", "#c98500", "#d55181"];
```

A channel is a settings object for one chart. The title and other fields update the chart display. The type sets the Highcharts chart style, while the slice tells WebDataRocks which data to use for rows, columns, and values.

For example, in the first channel, Year is used as the row label, and the four regional sales values are shown as separate chart lines:

```js
const channels = [
  { title: "Sales through the years", description: "Copies sold per release year, by region",
    chartType: "line",
    slice: { rows: [{ uniqueName: "Year" }], columns: [{ uniqueName: "Measures" }], measures: regionSales } },
  // ...
];
```

The other channels follow the same pattern.

---

## Step 8: Initialize WebDataRocks

Now we can create the pivot table itself. The chart variable holds the current Highcharts instance so it can be removed before a new one is drawn. currentChannel tracks which channel is active.

The constructor mounts the table in `#pivot`, populates it with records from `getData()`, and starts at the first channel’s slice. WebDataRocks calls `drawChart()` after the first report loads, and whenever the report changes, so sorting or filtering the pivot table updates the chart, too.

```js
let currentChannel = 0;
let chart = null;

const pivot = new WebDataRocks({
  container: "#pivot",
  width: "100%",
  height: "100%",
  report: {
    dataSource: { data: getData() },
    slice: channels[0].slice,
    options: { grid: { type: "compact", showGrandTotals: "off", showHeaders: false } },
    formats: [
      { name: "millions", thousandsSeparator: ",", decimalPlaces: 2, nullValue: "", textAlign: "right" }
    ]
  },
  reportcomplete: drawChart,
  reportchange: drawChart
});
```

---

## Step 9: Connect the Pivot Table to Highcharts

[<VPIcon icon="fas fa-globe"/>The WebDataRocks Highcharts connector](https://webdatarocks.com/doc/js/integration-with-highcharts/) adds a Highcharts API to the pivot instance. In short, its `getData()` method reads the current pivot report and passes Highcharts-ready categories and series to a callback. We take only the categories and series from it, with one value per category. Also, the previous chart is destroyed before its replacement is created, preventing multiple charts from appearing in the same container at the same time.

```js
function drawChart() {
  const channel = channels[currentChannel];

  pivot.highcharts.getData({ type: channel.chartType }, function (data) {
    const xAxis = Array.isArray(data.xAxis) ? data.xAxis[0] : data.xAxis;
    const categories = xAxis.categories;
    const series = data.series.map(function (s) {
      // One shared axis for all series and one value per category
      return { name: s.name, data: s.data.slice(0, categories.length) };
    });

    if (chart) chart.destroy();
    chart = Highcharts.chart("chart", {
      chart: { type: channel.chartType, backgroundColor: "transparent" },
      title: { text: null },
      credits: { enabled: false },
      colors: chartColors,
      xAxis: { categories: categories, labels: { style: { color: "#7dffa6" } } },
      yAxis: { title: { text: null }, labels: { style: { color: "#7dffa6" } } },
      legend: { enabled: series.length > 1, itemStyle: { color: "#7dffa6" } },
      plotOptions: { series: { stacking: channel.stacked ? "normal" : undefined } },
      series: series
    });
  });
}
```

---

## Step 10: Change Channels

One more interesting feature that I think is nice to have in our demo is that channel changes use keyboard shortcuts. `showChannelInfo()` copies the current channel’s number, title, and description to the TV screen and the pivot table panel. `switchChannel()` refreshes the labels, shows the static effect, and asks WebDataRocks to run the slice for the newly selected channel. When that report changes, the chart redraws.

```js
function showChannelInfo() {
  const channel = channels[currentChannel];
  document.getElementById("channel-number").textContent = "CH 0" + (currentChannel + 1);
  document.getElementById("channel-title").textContent = channel.title;
  // ...the same for #channel-description and #pivot-subtitle
}

function switchChannel(index) {
  if (index < 0) index = channels.length - 1;
  if (index >= channels.length) index = 0;

  currentChannel = index;
  showChannelInfo();
  showStatic();
  pivot.runQuery(channels[currentChannel].slice);
}
```

But it’s important to add a keydown handler that maps the left and right arrow keys to the previous and next channels.

```js
document.addEventListener("keydown", function (event) {
  if (event.target.closest("#pivot")) return;
  if (event.key === "ArrowLeft") switchChannel(currentChannel - 1);
  if (event.key === "ArrowRight") switchChannel(currentChannel + 1);
});

showChannelInfo();
```

---

## Step 11: Add the Static Effect

And here’s probably the most impressive and literally magical feature of our project: at the very last step of our tutorial, the effect when switching channels on the TV. When a channel changes, the canvas briefly covers the chart with TV static.

First, the function checks whether the visitor prefers reduced motion. If so, `showStatic()` exits immediately. Otherwise, on each animation frame for 380 milliseconds, it fills the canvas with random green pixels. Then it removes the switching class.

```js
function showStatic() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const screen = document.getElementById("screen");
  const canvas = document.getElementById("static-noise");
  const context = canvas.getContext("2d");
  const image = context.createImageData(canvas.width, canvas.height);
  const endTime = performance.now() + 380;

  screen.classList.add("switching");

  function drawFrame() {
    fillWithNoise(image);
    context.putImageData(image, 0, 0);

    if (performance.now() < endTime) {
      requestAnimationFrame(drawFrame);
    } else {
      screen.classList.remove("switching");
    }
  }
  requestAnimationFrame(drawFrame);
}
```

The `fillWithNoise()` helper paints every pixel of the canvas in a random shade of green. It’s quite a short loop, so you can copy it from the full code on my JSFiddle. I'll leave the link below.

And now the final step is an effect of static noise in CSS:

```css
#static-noise {
  position: absolute;
  inset: 0;
  z-index: 2;
  width: 100%;
  height: 100%;
  image-rendering: pixelated;
  opacity: 0;
  pointer-events: none;
}
.screen.switching #static-noise { opacity: 1; }

@media (prefers-reduced-motion: reduce) {
  .screen::before { animation: none; }
}
```

---

## Wrapping Up

So, to sum up this tutorial, we built a retro TV dashboard that displays decades’ worth of video game sales data. Along the way, you learned how to draw a TV using only CSS, set up WebDataRocks with calculated measures and a themed grid, and keep a Highcharts chart in sync with the pivot table.

And don’t forget about the fact that you can customize this project the way you want: skip some styling or maybe add your own.

So, I’d like to hear your feedback on this tutorial and any ideas for the next ones.

Oh, I almost forgot: you can find the full code for this pet project on [<VPIcon icon="fas fa-globe"/>my JSFiddle](https://jsfiddle.net/filozopdasha/3dnLq8rh/). Happy learning!

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "How to Build a Retro Dashboard with WebDataRocks, Highcharts, and Pure CSS",
  "desc": "Hi! I'm Daria, and I'm back with another data visualization pet project. In my previous tutorial, I built a university ranking dashboard that you can check out here. This time, I wanted to try somethi",
  "link": "https://chanhi2000.github.io/bookshelf/freecodecamp.org/how-to-build-a-retro-dashboard-with-webdatarocks-highcharts-and-pure-css.html",
  "logo": "https://cdn.freecodecamp.org/universal/favicons/favicon.ico",
  "background": "rgba(10,10,35,0.2)"
}
```
