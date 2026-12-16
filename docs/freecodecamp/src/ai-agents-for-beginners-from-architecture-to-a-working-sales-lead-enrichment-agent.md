---
lang: en-US
title: "AI Agents for Beginners – From Architecture to a Working Sales & Lead Enrichment Agent"
description: "Article(s) > AI Agents for Beginners – From Architecture to a Working Sales & Lead Enrichment Agent"
icon: fas fa-language
category:
  - Python
  - Node.js
  - n8n
  - AI
  - LLM
  - Tool
  - Google
  - Google Drive
  - Google Sheets
  - Youtube
  - Article(s)
tag:
  - blog
  - freecodecamp.org
  - py
  - python
  - node
  - nodejs
  - node-js
  - n8n
  - ai
  - artificial-intelligence
  - llm
  - large-language-models
  - tool
  - google
  - google-gemini
  - google-drive
  - google-sheets
  - youtube
  - crashcourse
head:
  - - meta:
    - property: og:title
      content: "Article(s) > AI Agents for Beginners – From Architecture to a Working Sales & Lead Enrichment Agent"
    - property: og:description
      content: "AI Agents for Beginners – From Architecture to a Working Sales & Lead Enrichment Agent"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/freecodecamp.org/ai-agents-for-beginners-from-architecture-to-a-working-sales-lead-enrichment-agent.html
prev: /ai/llm/articles/README.md
date: 2026-12-04
isOriginal: false
author:
  - name: Beau Carnes
    url: https://freecodecamp.org/news/author/beaucarnes/
cover: https://i.ytimg.com/vi/5tigibIvyFo/maxresdefault.jpg
---

# {{ $frontmatter.title }} 관련

```component VPCard
{
  "title": "Python > Article(s)",
  "desc": "Article(s)",
  "link": "/programming/py/articles/README.md",
  "logo": "/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

```component VPCard
{
  "title": "n8n > Article(s)",
  "desc": "Article(s)",
  "link": "/programming/js-n8n/articles/README.md",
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

```component VPCard
{
  "title": "Google Drive > Article(s)",
  "desc": "Article(s)",
  "link": "/tool/google-drive/articles/README.md",
  "logo": "https://chanhi2000.github.io/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

```component VPCard
{
  "title": "Excel > Article(s)",
  "desc": "Article(s)",
  "link": "/tool/xls/articles/README.md",
  "logo": "https://chanhi2000.github.io/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

[[toc]]

---

<SiteInfo
  name="AI Agents for Beginners – From Architecture to a Working Sales & Lead Enrichment Agent"
  desc="An AI agent is an LLM that is given a goal, a set of tools, and the autonomy to decide which tools to use in a loop until the goal is complete. The agent built in this course researches each new sales"
  url="https://freecodecamp.org/news/ai-agents-for-beginners-from-architecture-to-a-working-sales-lead-enrichment-agent"
  logo="https://cdn.freecodecamp.org/universal/favicons/favicon.ico"
  preview="https://i.ytimg.com/vi/5tigibIvyFo/maxresdefault.jpg"/>

An AI agent is an LLM that is given a goal, a set of tools, and the autonomy to decide which tools to use in a loop until the goal is complete. The agent built in this course researches each new sales lead on the live web, scores it against an ideal customer profile, and drafts a personalized outreach email.

We just published a course on the freeCodeCamp.org YouTube channel that will teach you how AI agents work and how to build a sales and lead enrichment agent from scratch. I created this course, and Oxylabs provided a grant to make it possible.

You'll build the workflow visually in n8n, then see the same agent loop in Python, using the Oxylabs Web API for web search and scraping.

In this course, you will learn:

- **Agent Architecture**<br/>How the model, instructions, memory, and tools fit together in a loop of thinking, calling a tool, and observing the result.
- **Live Web Data for Agents**<br/>Why stale training data and plain HTTP GET requests break down on JavaScript-rendered sites, bot protection, and messy HTML.
- **Building the Workflow in n8n**<br/>How to connect a Google Sheets trigger, an AI Agent node, Oxylabs search and scrape tools, and a structured output parser.
- **The Same Agent in Python**<br/>How a short loop runs whichever Oxylabs tool the model requests and appends each result to the conversation history.
- **Testing & Production Reliability**<br/>How the agent handles Vercel and a local bakery, plus five tips such as capping max iterations and keeping a human in the loop.
- **MCP & Agent Skills**<br/>How the Oxylabs remote MCP server and skill.md instruction files fit into a larger agent setup.

Watch the full course on the [<VPIcon icon="fa-brands fa-youtube"/>freeCodeCamp.org YouTube channel](https://youtu.be/5tigibIvyFo) (43-minute watch).

<YouTubeEmbed src="https://youtu.be/5tigibIvyFo" />

::: info

<SiteInfo
  name="beaucarnes/ai-agents-sales-lead-enrichment"
  desc="Companion code, prompts, diagrams, and n8n workflow for the freeCodeCamp AI Agents for Beginners course"
  url="https://github.com/beaucarnes/ai-agents-sales-lead-enrichment/"
  logo="https://github.githubassets.com/favicons/favicon-dark.svg"
  preview="https://opengraph.githubassets.com/1/beaucarnes/ai-agents-sales-lead-enrichment"/>

<SiteInfo
  name="Web API for AI Agents – Exclusive Discount | Oxylabs"
  desc="Connect AI agents to the live web with one API. Get $5 in free credits and an exclusive discount with the promo code inside."
  url="https://oxylabs.io/pages/influencers-freecodecamp/"
  logo="https://oxylabs.io/favicon.png"
  preview="https://oxylabs.io/images/og-image.png"/>

:::

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "AI Agents for Beginners – From Architecture to a Working Sales & Lead Enrichment Agent",
  "desc": "An AI agent is an LLM that is given a goal, a set of tools, and the autonomy to decide which tools to use in a loop until the goal is complete. The agent built in this course researches each new sales",
  "link": "https://chanhi2000.github.io/bookshelf/freecodecamp.org/ai-agents-for-beginners-from-architecture-to-a-working-sales-lead-enrichment-agent.html",
  "logo": "https://cdn.freecodecamp.org/universal/favicons/favicon.ico",
  "background": "rgba(10,10,35,0.2)"
}
```
