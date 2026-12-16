---
lang: en-US
title: "My Coding Workflow With AI Agents"
description: "Article(s) > My Coding Workflow With AI Agents"
icon: fa-brands fa-claude
category:
  - AI
  - LLM
  - Anthropic
  - Claude
  - Article(s)
tag:
  - blog
  - milanjovanovic.tech
  - ai
  - artificial-intelligence
  - llm
  - large-language-models
  - anthropic
  - claude
head:
  - - meta:
    - property: og:title
      content: "Article(s) > My Coding Workflow With AI Agents"
    - property: og:description
      content: "My Coding Workflow With AI Agents"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/milanjovanovic.tech/my-coding-workflow-with-ai-agents.html
prev: /ai/claude/articles/README.md
date: 2026-12-19
isOriginal: false
author: Milan Jovanović
cover: https://milanjovanovic.tech/blog-covers/mnw_225.png
---

# {{ $frontmatter.title }} 관련

```component VPCard
{
  "title": "Claude > Article(s)",
  "desc": "Article(s)",
  "link": "/ai/claude/articles/README.md",
  "logo": "/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

[[toc]]

---

<SiteInfo
  name="My Coding Workflow With AI Agents"
  desc="You can run parallel Claude Code agents on one repository by giving each agent a small task and a separate git worktree."
  url="https://milanjovanovic.tech/blog/my-coding-workflow-with-ai-agents"
  logo="https://milanjovanovic.tech/profile_favicon.png"
  preview="https://milanjovanovic.tech/blog-covers/mnw_225.png"/>

You can run parallel [<VPIcon icon="fa-brands fa-claude"/>Claude Code](https://code.claude.com/docs/en/overview) agents on one repository by giving each agent a small task and a separate git worktree. The rules in <VPIcon icon="fa-brands fa-markdown"/>`AGENTS.md` and the real test suite will get the agent from the task to a pull request. You'll still need git hooks for the rules it shouldn't break, and you'll review the high-risk pull requests yourself.

I've been running multiple coding agent sessions in parallel every day. Right now I mostly use [<VPIcon icon="fa-brands fa-claude"/>Claude Code**](https://claude.com/product/claude-code), [<VPIcon icon="iconfont icon-openai"/>Codex](https://openai.com/codex/), and [<VPIcon icon="iconfont icon-antigravity"/>Antigravity](https://antigravity.google/).

Each agent works on a separate task, and you can see what that looks like on my GitHub contribution graph (`8,133` contributions in the last year, and I only picked up the pace in June):

![Milan's GitHub contribution graph showing 8,133 contributions in the last year across parallel coding agent sessions.](https://milanjovanovic.tech/blogs/mnw_225/github_contributions.png)

Running parallel coding agents won't work well if the sessions edit the same branch or skip your tests. Each agent needs a clear task, a separate branch, and local tests it can run until the build passes. In this week's newsletter, I want to walk you through my current AI coding workflow from start to finish:

![Milan's current AI coding workflow: Engineer starts with a spec, logs, or /goal in an isolated git worktree backed by the repo rulebook, runs local verification loops until checks pass, opens a pull request with a preview link for human review, and cleans up the worktree after merge.](https://milanjovanovic.tech/blogs/mnw_225/ai_dev_workflow.png)

Let's dive in.

---

## Starting With Real Inputs and a Plan

Almost all of my pull requests are based on documentation I wrote previously in the repository, and the agent uses that as the baseline to produce the actual pull request. When the pull requests come back, I use that same document to check if everything is in order.

Documentation doesn't always mean a formal design document. Many times it's just a plain list of tasks in a markdown checklist in the repository, and multiple agents will pick off items from that task list in parallel. A good task on that list will fit in one pull request.

Of course, you don't need a design document or a task list for every single task. Sometimes I just give the agent a failing build log or a Lighthouse report instead. And for larger changes, I'll ask the agent to review the code and put together a plan first.

---

## Running Parallel Agents in Git Worktrees

First, I tell the agent to work in a separate [<VPIcon icon="iconfont icon-git"/>git worktree](https://git-scm.com/docs/git-worktree) on a separate branch. I keep all of these worktrees inside a <VPIcon icon="fas fa-folder-open"/>`.worktrees` folder that's ignored by git, so the agents don't work in my main checkout:

```sh
git fetch origin main
git worktree add .worktrees/ui-ux-polish -b feat/ui-ux-polish origin/main
```

With [**vertical slices**](/milanjovanovic.tech/vertical-slices-vs-layered-architecture-ai-agents.md), adding a new feature is mostly writing new code. Each agent works in a separate file for that feature, so parallel agents don't edit the same files and cause merge conflicts.

When I have a few agents running in parallel on my `modular-monolith` repository, `git worktree list` shows the active branches on disk:

```plaintext
~/repos/modular-monolith                              06ac9f6 [main]
~/repos/modular-monolith/.worktrees/orders-cancel     0d6d45a [feat/orders-cancel]
~/repos/modular-monolith/.worktrees/sqlx-upgrade      9b2e104 [feat/rust-sqlx-09]
~/repos/modular-monolith/.worktrees/cli-skeleton-fix  9dcdfd0 [fix/ts-skeleton]
```

Note that a new worktree only includes the files tracked by git, so your local `.env` file won't be copied over automatically. You need to document the setup steps in <VPIcon icon="fa-brands fa-markdown"/>`AGENTS.md` so the agent doesn't waste time debugging a missing configuration file.

Each worktree also has a separate copy of the build output, so running many coding agents in parallel will eat a lot of disk storage and push your CPU and RAM hard.

That's why I invested in a small home lab with a **Mac Mini M4** (from my [**Katabench system design post**](/milanjovanovic.tech/the-system-design-behind-my-new-saas.md)) and a Beelink [**Linux mini PC**](/milanjovanovic.tech/cloudflare-tunnel-hide-backend-ip.md):

![Milan's small home lab rack with a Mac Mini M4, a Beelink Linux mini PC, a 4-bay NAS, UniFi networking gear, and a UPS.](https://milanjovanovic.tech/blogs/mnw_225/homelab.webp)

Running agents on another machine also protects your local files. A worktree won't stop an agent from running a command in another folder.

A few weeks ago, I ran [**nine AI agents to rebuild a .NET app**](/milanjovanovic.tech/ai-agents-rebuild-dotnet-app.md) on my laptop, and one of them ran a git command in my main checkout and deleted an untracked file. So for unattended runs, I put Claude Code inside a [**locked-down Docker container**](/milanjovanovic.tech/claude-code-sandbox-vps.md) on a separate Ubuntu VPS where I can send it tasks from my phone:

![Comparison of git worktrees on a laptop (where all branches share the same filesystem and an agent in a worktree can still run commands in the main checkout) versus an isolated VPS Docker container with its own git clone.](https://milanjovanovic.tech/blogs/mnw_225/worktree_isolation.png)

---

## Running Real Verification Loops

You don't need to write a long checklist in your prompt for every task. To ask the agent to look at a failing build, all I need to do is send it a short link:

```plaintext
fix CI: https://github.com/m-jovanovic/modular-monolith/actions/runs/49505716497
```

I prefer keeping the project structure, rules, and test commands in <VPIcon icon="fa-brands fa-markdown"/>`AGENTS.md`, local skills, and git hooks instead of repeating them in every prompt. That's how you build a good agent harness that you can reuse between projects. The benefit is you can send a short prompt like this, and the agent will still know how to work in a separate branch and verify the code.

In this run, the agent tracked down the failing CLI skeleton check, pushed a one-line fix, and all 16 checks went green eight minutes later:

![Before and after GitHub Actions runs on m-jovanovic/modular-monolith: run 49505716497 failed on Verify create-modular-monolith CLI, and run 49507186427 passed all 16 checks eight minutes later after a one-line fix.](https://milanjovanovic.tech/blogs/mnw_225/ci_fix_before_after.png)

To get an agent to work on a task until it's done, I use the `/goal` command. This may differ between harnesses, but most of the popular ones have it.

In Claude Code, [<VPIcon icon="fa-brands fa-claude"/>a model checks your goal](https://code.claude.com/docs/en/goal) after every turn, but it won't run the tests, so ask for the test output as part of the goal.

In the happy path, the agent writes the tests and everything passes without any issues. But if a test fails while the agent is trying to finish a goal, it will sometimes skip that test or lower your coverage unless your <VPIcon icon="fa-brands fa-markdown"/>`AGENTS.md` rules forbid it. A vague goal like "make the tests pass" can also pass if a test is skipped, so I always check the test files in the diff.

For frontend work on this site, I also use a local skill that builds the site and checks desktop and mobile screenshots in headless Chrome.

---

## Adding <VPIcon icon="fa-brands fa-markdown"/>`AGENTS.md`, Skills, and Hooks

I prefer keeping the instructions in <VPIcon icon="fa-brands fa-markdown"/>`AGENTS.md`, because other coding agents like Codex and Antigravity read it too. Claude Code looks for <VPIcon icon="fa-brands fa-markdown"/>`CLAUDE.md` first, so here's the one-line file I keep there:

```md title="CLAUDE.md"
@AGENTS.md
```

Newer versions of Claude Code will also [**read <VPIcon icon="fa-brands fa-markdown"/>`AGENTS.md` directly**](https://code.claude.com/docs/en/memory) if there isn't a <VPIcon icon="fa-brands fa-markdown"/>`CLAUDE.md` in your project.

In <VPIcon icon="fa-brands fa-markdown"/>`AGENTS.md`, I list the commands to build and test the solution, a short overview of the folder structure, and any project rules I don't want an agent to break. For **Katabench**, I even had to mention that I [**turned off GitHub Actions for pull requests**](/milanjovanovic.tech/i-turned-off-ci-for-pull-requests.md) so an agent won't try to add a workflow back. I also explain why that workflow isn't there, because an agent can assume it was removed by accident.

You can check my public [<VPIcon icon="iconfont icon-github"/>`m-jovanovic/modular-monolith`](https://github.com/m-jovanovic/modular-monolith) repository on GitHub if you want to browse a real example. Besides <VPIcon icon="fa-brands fa-markdown"/>`CLAUDE.md` and the <VPIcon icon="fas fa-folder-open"/>`.worktrees` rule in [<VPIcon icon="fa-brands fa-markdown"/>`AGENTS.md` (<VPIcon icon="iconfont icon-github"/>`m-jovanovic/modular-monolith`)](https://github.com/m-jovanovic/modular-monolith/blob/main/AGENTS.md), it also has the `.agents` skills, `docs`, and `scripts` folders right at the root:

![The AGENTS.md playbook in Milan's public modular-monolith GitHub repository showing the .agents skills folder, docs, scripts, and mandatory .worktrees/ workflow.](https://milanjovanovic.tech/blogs/mnw_225/modular_monolith_agents_md.png)

After a week or so working on a project, I just asked the agent what repetitive tasks I was asking it to do, and if it could turn those into skills.

I also have a git hook that stops direct commits on <VPIcon icon="fas fa-code-branch"/>`main`, and a pre-push hook that runs our Docker tests locally on every push. Once the tests pass, `gh-signoff` posts a green status check on the commit so GitHub lets us merge the pull request.

---

## Reviewing Pull Requests Across Projects

The agents open pull requests on GitHub with live preview links, and on commercial projects I inspect or merge them based on risk.

Of course, if I'm working on something mission critical, I definitely want to go in and actually debug the code. If it's something trivial that I've done myself dozens of times before, and CI is green, I'll just check the preview, click Merge on GitHub, and deploy it right away.

On my personal projects, I'm trying to go a step further. In my opinion, the goal there should increasingly become to automate yourself away as the weakest link in the chain.

AI-generated code tends to be verbose, full of comments, and full of unnecessary abstractions like an interface with just a single implementation that only exists to help unit testing with mocks. With the proper guardrails and tests in place, agents are already very good at reviewing code and catching those issues before I ever look at the diff. I still check the live preview when there's a UI change, and once I merge the pull request on GitHub, I reply `"merged"` in the session so the agent removes the worktree and local branch.

---

## Summary

You might be tempted to write a huge <VPIcon icon="fa-brands fa-markdown"/>`AGENTS.md` file and dozens of hooks before running your first agent. I urge you not to do it. Instead, I think you should start with a short design document or task list and split the subtasks across separate worktrees.

Your <VPIcon icon="fa-brands fa-markdown"/>`AGENTS.md` file, skills, and git hooks will grow naturally from real pain points as you review the code. It's easy to start with this workflow on your next feature, and I hope you'll give it a try.

If you want to see these rules, skills, and checks in a real repository, check out [<VPIcon icon="iconfont icon-github"/>`m-jovanovic/modular-monolith`](https://github.com/m-jovanovic/modular-monolith) on GitHub.

---

## Frequently Asked Questions

::: details What should you put in a design document for a coding agent?

The standard approach for working with a coding agent is sending a quick prompt for a small fix or CI failure. This is simple and works great for minor edits, because we don't need much upfront context. However, for larger features, a short design doc or markdown checklist with testing constraints allows you to guide parallel agents reliably.

:::

::: details How do you stop AI coding agents from writing verbose code or skipping tests?

Written rules in AGENTS.md are helpful to curb verbose code and forbid lowered coverage or bypassed checks. They're easy to update and provide almost instant guidance across every coding session. But you can't be fully confident in risky changes like auth or migrations without real integration tests and a careful code review.

:::

::: details Should you use CLAUDE.md or AGENTS.md in a .NET repository?

The most straightforward approach is to keep your repository rules in AGENTS.md instead of maintaining two copies. Codex and Antigravity work with AGENTS.md, while Claude Code looks for CLAUDE.md first and falls back to AGENTS.md if there isn't one. You can still put @AGENTS.md in CLAUDE.md, and this means all of your tools will share one file.

:::

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "My Coding Workflow With AI Agents",
  "desc": "You can run parallel Claude Code agents on one repository by giving each agent a small task and a separate git worktree.",
  "link": "https://chanhi2000.github.io/bookshelf/milanjovanovic.tech/my-coding-workflow-with-ai-agents.html",
  "logo": "https://milanjovanovic.tech/profile_favicon.png",
  "background": "rgba(79,70,229,0.2)"
}
```
