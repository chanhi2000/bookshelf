---
lang: en-US
title: "How to Build an Agentic Home Network Security System with A2A, A2UI, Flutter, Serverpod 4 and Antigravity"
description: "Article(s) > How to Build an Agentic Home Network Security System with A2A, A2UI, Flutter, Serverpod 4 and Antigravity"
icon: fa-brands fa-dart-lang
category:
  - Dart
  - Flutter
  - AI
  - LLM
  - MCP
  - Anthropic
  - Claude
  - Google
  - Google Antigravity
  - Article(s)
tag:
  - blog
  - freecodecamp.org
  - dart
  - flutter
  - ai
  - artificial-intelligence
  - llm
  - large-language-models
  - mcp
  - model-context-protocol
  - anthropic
  - claude
  - google
  - antigravity
  - google-antigravity
head:
  - - meta:
    - property: og:title
      content: "Article(s) > How to Build an Agentic Home Network Security System with A2A, A2UI, Flutter, Serverpod 4 and Antigravity"
    - property: og:description
      content: "How to Build an Agentic Home Network Security System with A2A, A2UI, Flutter, Serverpod 4 and Antigravity"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/freecodecamp.org/how-to-build-an-agentic-home-network-security-system.html
prev: /programming/dart/articles/README.md
date: 2026-12-09
isOriginal: false
author:
  - name: Anna Muzykina
    url: https://freecodecamp.org/news/author/muzykina/
cover: https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/3d0a7eac-8080-468f-ba8f-987e00bf7a00.png
---

# {{ $frontmatter.title }} 관련

```component VPCard
{
  "title": "Dart > Article(s)",
  "desc": "Article(s)",
  "link": "/programming/dart/articles/README.md",
  "logo": "/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

```component VPCard
{
  "title": "Claude > Article(s)",
  "desc": "Article(s)",
  "link": "/ai/claude/articles/README.md",
  "logo": "/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

```component VPCard
{
  "title": "Google Antigravity > Article(s)",
  "desc": "Article(s)",
  "link": "/ai/antigravity/articles/README.md",
  "logo": "/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

```component VPCard
{
  "title": "MCP > Article(s)",
  "desc": "Article(s)",
  "link": "/ai/mcp/articles/README.md",
  "logo": "/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

[[toc]]

---

<SiteInfo
  name="How to Build an Agentic Home Network Security System with A2A, A2UI, Flutter, Serverpod 4 and Antigravity"
  desc="If you find it hard to imagine that you can build and deploy a full-stack app in 10 minutes with a working back-end, then this tutorial is for you. Here, we'll work through a practical example and bui"
  url="https://freecodecamp.org/news/how-to-build-an-agentic-home-network-security-system"
  logo="https://cdn.freecodecamp.org/universal/favicons/favicon.ico"
  preview="https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/3d0a7eac-8080-468f-ba8f-987e00bf7a00.png"/>

If you find it hard to imagine that you can build and deploy a full-stack app in 10 minutes with a working back-end, then this tutorial is for you.

Here, we'll work through a practical example and build an Agentic Home Network Security App with a Liquid Glass and Asymmetric Bento grid design. To follow along, you'll only need [<VPIcon icon="fas fa-globe"/>Serverpod App Studio](https://serverpod.dev/appstudio) and an AI Code Editor. I'll use [<VPIcon icon="iconfont icon-antigravity"/>Antigravity](https://antigravity.google/).

The idea of this project came to me one day when my home internet slowed down and I wanted to check how many live devices were connected to my Wi-Fi.

Using the prompts I share in this guide, it took me around 10 minutes to see a working screen with my connected devices, powered by a pure Dart backend, PostgreSQL, and two Gemini AI agents. You can find the full source code in my GitHub repository [<VPIcon icon="iconfont icon-github"/>`Anna-Myzukina/network_security`](https://github.com/Anna-Myzukina/network_security).

::: note Prerequisites

To understand and follow along with this tutorial, you'll need:

- [<VPIcon icon="fas fa-globe"/>Serverpod App Studio](https://serverpod.dev/appstudio) for macOS or Windows
- Any agentic AI code editor of your choice, like [<VPIcon icon="iconfont icon-antigravity"/>Google Antigravity](https://antigravity.google/), [<VPIcon icon="iconfont icon-claude"/>Claude Code](https://claude.com/product/claude-code), or [<VPIcon icon="fas fa-globe"/>Cursor](https://cursor.com/)
- A Gemini API key from [<VPIcon icon="fa-brands fa-google"/>Google AI Studio](https://aistudio.google.com/)
- Optional: A [<VPIcon icon="fas fa-globe"/>Serverpod Cloud](https://serverpod.dev/cloud) account for deploying the finished full-stack app to the web

We'll use Serverpod App Studio, so you don't need to manually install the Flutter SDK, Dart, or Docker ahead of time. The environment sets everything up automatically.

:::

---

## From Chatbots to Multi-Agent Systems: How MCP, A2A, and A2UI Work Together

### 1. The Model Context Protocol (MCP)

Before we dive deeper into agents, let's talk a little about LLMs, which you've likely used recently, such as ChatGPT or Gemini. A standard language model has no awareness of your live environment: you send text in (a prompt), and you get text out (a response). Also it can't see which devices are currently connected to your home Wi-Fi router, nor can it inspect your connection logs.

Thanks to [<VPIcon icon="fa-brands fa-google"/>the Model Context Protocol](https://cloud.google.com/discover/what-is-model-context-protocol) (MCP), an AI agent can transform a passive model into an active software component. MCP is an open standard designed to address this challenge. It provides a secure and standardized "language" that allows LLMs to interact with external data, applications, and services.

MCP acts as a connecting layer, enabling AI to move beyond static knowledge and become a dynamic agent capable of retrieving up-to-date information and performing actions. This makes it more accurate, useful, and autonomous.

An agent combines a reasoning model, a clearly defined goal, memory of its current state, and access to external tools via MCP, which connects the agent to databases, files, and APIs. When an event occurs, the agent analyzes the context, employs the right tools, and determines the next steps.

For highly specialized tasks, a single agent is typically enough. But if you entrust the security of an entire home network to a single monolithic "all-purpose" agent, the system will likely encounter three major problems:

- Context overload and hallucinations: Squeezing raw packet parsing, cybersecurity rules, and UI layout instructions into one massive prompt causes the model to lose focus and invent facts.
- Loss of control: If the same agent reads untrusted network data and holds full permissions to modify security settings, a single prompt injection can compromise the entire system.
- High latency and API costs: Routing every routine ping from a smart lightbulb or TV through a heavy reasoning model is slow and expensive.

Production applications often solve this issue with a [<VPIcon icon="fa-brands fa-google"/>Multi-Agent System](https://cloud.google.com/discover/what-is-a-multi-agent-system) (MAS): a coordinated team of narrow specialists managed by a backend orchestrator.

In our project, we'll split the workload across these specialized roles:

- a fast triage agent filters everyday Wi-Fi events
- a deep threat analyst powered by Gemini 4 Carbon investigates confirmed anomalies
- a UI agent decides how to alert the homeowner

### 2. Agent2Agent (A2A) Protocol Specification

There's another important concept for our project: the Agent2Agent protocol. While MCP connects an agent to its tools, the open [<VPIcon icon="fas fa-globe"/>A2A](https://a2a-protocol.org/latest/specification/) (Agent2Agent) protocol standardizes communication between independent agents.

In real-world architectures, agents are often built by different teams, hosted as separate services, or written in different languages. A2A is built around the principle of Opaque Execution: agents discover each other and collaborate on tasks without ever exposing their internal memory, system prompts, or private tool implementations.

### 3. A2UI (Agent-to-User Interface)

And the last key concept to understand is [<VPIcon icon="fas fa-globe"/>A2UI (Agent-to-User Interface)](https://a2ui.org/). It's an open-source generative UI framework that enables agents to select and compose personalized, brand-native, and secure interfaces in real time. It pairs an agent-optimized streaming protocol with SDKs and native platform renderers, including the official [<VPIcon icon="fa-brands fa-dart-lang"/>a2ui_flutter](https://pub.dev/packages/a2ui_flutter) package for Flutter.

On the generative UI spectrum, A2UI hits the sweet spot between two extremes:

1. Static pre-built screens are predictable, but you can't manually hardcode a rigid screen layout for every possible combination of security context and user intent.
2. Raw code generation (asking an LLM to output HTML & JS on the fly) is fragile and dangerous, and hallucinations can break your design system and expose your client app to code-injection attacks.

Here's how A2UI works across a live network stream:

First, over the network connection between your server and client, the agent sends lightweight JSON blueprints (initializing a screen region via **createSurface**, assembling approved catalog widgets via **updateComponents**, and syncing state via two-way data bindings), never raw scripts.

Second, instead of making the user stare at a loading spinner until the entire LLM response finishes, the server keeps a live stream open and pushes JSON chunks incrementally as the agent thinks. On the client side, [<VPIcon icon="fa-brands fa-dart-lang"/>`a2ui_flutter`](https://pub.dev/packages/a2ui_flutter) draws and updates native Flutter widgets progressively with zero layout jank across mobile, desktop, or web.

Finally, every rendered A2UI surface is interactive. When you tap the `CONFIRM QUARANTINE` button on a threat card, the client dispatches a structured action event back to the server so a human always approves the final step.

---

## How to Get Started with Serverpod App Studio

Let's start building our project. First of all, we need to install Serverpod App Studio. Why are we using it? So, I like to work quickly, and it helped me (and I hope will help you) save a lot time.

Spinning up a full-stack application locally usually means spending an hour installing matching Flutter and Dart SDKs, configuring Docker containers for PostgreSQL, setting up PATH variables, and juggling three terminal tabs. Many developers (especially those new to Flutter, Dart backends, or Docker) burn out on setup before writing a single line of application logic.

[<VPIcon icon="fas fa-globe"/>Serverpod App Studio](https://serverpod.dev/appstudio) eliminates that friction completely. It's available for macOS and Windows, and packages the entire full-stack Dart development workflow into one desktop app:

- Automatically downloads and manages Flutter, Dart, and the Serverpod CLI (even if you have never installed Flutter on your machine)
- Runs an embedded zero-configuration PostgreSQL database with no Docker required
- Displays a live interactive preview of your Flutter app right next to your backend server status
- Pre-configures agent rules, 40+ Serverpod and Flutter skills, and local MCP servers tailored for your AI editor.

---

## Install Serverpod App Studio

Go here: [<VPIcon icon="fas fa-globe"/>https://serverpod.dev/appstudio](https://serverpod.dev/appstudio) and download the installer for your operating system (**macOS Download** or **Windows Download**).

![Serverpod download pageServerpod App Studio download page showing the macOS Download and Windows Download buttons](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/b0ae02b9-c5d3-4680-a2cf-b0e5c8cd7c01.png)

Choose a folder for **Serverpod App Studio** (I created a dedicated folder for my Serverpod apps and installed it there).

![macOS Finder save dialog saving the AppStudio-0.3.0-arm64.zip archive into the serverpod_apps folder](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/32754c84-da9d-4466-b185-d30531d82d5c.png)

Unpack the downloaded archive and launch **App Studio**. On first launch, App Studio prompts you to install its bundled development toolchain. Go ahead and click `Install` and wait a couple of minutes while it sets everything up (you also have a *Quit & Install Later* option, but we'll install it right away).

Installation only takes a couple of minutes.

---

## Create the Project

Once installation finishes, click `+ New Project` on the welcome screen:

![Serverpod App Studio welcome screen with a red arrow pointing to the + New Project button](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/1f95e266-a2f7-458e-a7d6-3bb2b8e77271.png)

Fill in three fields:

1. Project name
2. Location
3. AI Editor

![Serverpod App Studio New Project dialog highlighting the Project name field, Location Choose button, External AI editor options, and Create button](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/47921cb8-c4a5-4331-9da6-1f51a1c533a3.png)

In my example, my app name is `network_security`, and my lovely AI Editor is `Antigravity`:

1. **Project name:** Enter `network_security` (Dart package names use `snake_case`).
2. **Location:** Pick the parent folder where you keep your projects (I created a dedicated folder for my Serverpod apps).
3. **AI Editor:** Select your preferred coding agent, such as Antigravity, Claude Code, or Cursor.
4. Click the `Create` button.

![Serverpod App Studio New Project dialog with network_security entered as the project name, Antigravity selected as the AI editor, and a red arrow pointing to Create](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/3487a319-4544-4316-b53c-244f7a4b55d5.png)

The initial setup takes roughly a minute while App Studio generates the workspace, resolves packages, applies the initial PostgreSQL migration, and compiles your app.

![Serverpod App Studio progress dialog showing Creating network_security_test and Running serverpod generator](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/1cb8ce73-06eb-42de-aaac-f034f8626e68.png) ![Serverpod App Studio Starting your project dialog showing the Prompt Generator and Dismiss buttons while compiling the server](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/953b6eca-7264-4016-982d-93570a6ccc7b.png)

You can close the welcome tip by clicking `Dismiss` (or `Don't show this again`).

![Serverpod App Studio live phone preview displaying the running Serverpod Example starter app with an Enter your name field](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/9946466a-e2ca-4b70-bea2-ae35004a8689.png)

Right away, you'll see your full-stack starter app up and running inside App Studio!

### Quick Tour of the App Studio Interface and Project Structure:

Before moving forward, let’s get familiar with the Interface in App Studio.

In newer releases of App Studio, the server log pane is hidden by default to maximize preview space. To view real-time backend logs alongside your app, open the top menu bar and select Logs and then Show Logs.

![Serverpod App Studio Logs menu with Show Logs selected](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/5d8bbd19-a19e-4ba4-8822-584c942b6096.png)

Or you can Hide Logs if you prefer:

![Serverpod App Studio with the server logs panel next to the phone preview and Hide Logs in the Logs menu](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/e973be0f-0ebd-41b2-94f6-8515dd9e5a7f.png)

You'll find the restart buttons at the top-right. The lightning bolt (⚡, or ⌘ + R on Mac / Ctrl + R on Windows) triggers a fast **Hot Restart** across both server and preview, while the circular arrow (**↻**) performs a **full restart from scratch**.

![Serverpod App Studio toolbar with the Hot Restart lightning icon and Full Restart icon underlined in red](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/3be62682-ec26-430f-8552-c084f2f58e1b.png)

You can use the preview toolbar to switch seamlessly between portrait phone, landscape phone, and desktop viewports, or toggle light and dark mode on the fly using the sun and moon icons.

![Serverpod App Studio preview toolbar with the Preview label, viewport size icons, and light or dark mode toggles marked in red](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/6f2ed0f2-ae2b-48f6-bea8-2e929241448f.png)

The Running status indicator (top-left) confirms that the background Serverpod Runner is actively running your Dart server, embedded PostgreSQL database, and Flutter preview. Keep App Studio open while coding. Closing the project window stops the local stack.

![Serverpod App Studio top bar with numbered arrows: first to the Running status, second to the Open in Antigravity link, and third to the Publish to Cloud button](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/30af0c2f-9159-442f-8951-a3ddf9ee5dbc.png)

Depending on which editor you chose during setup, you may see a quick-launch button in the top-right toolbar, such as `Open in Antigravity` or `Open in Claude Code ↗`.

Make sure you're running **Serverpod App Studio `0.4.1` or newer**. In the top-right toolbar, right next to `Publish to Cloud`, click `Open in Antigravity ↗` (or `Open in Claude Code ↗`, as seen in Serverpod founder Viktor’s video [<VPIcon icon="fa-brands fa-youtube"/>Getting started with Serverpod App Studio](https://youtu.be/V6AeFyEFedM?si=r3OOFlQs3Rr0ckqd), or `Open in Cursor ↗`).

![Serverpod App Studio top bar with a red arrow to the Open in Antigravity button](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/cb529fba-5e7c-455b-85ae-0d8c0740ec5e.png)

Clicking `Open in Antigravity ↗` automatically opens the exact <VPIcon icon="fas fa-folder-open"/>`network_security/` project root, not a parent wrapper folder, so your editor immediately picks up <VPIcon icon="fa-brands fa-markdown"/>`AGENTS.md` and the <VPIcon icon="fas fa-folder-open"/>`.agents/` skills directory. Remember to keep the App Studio window open with the green `Running` status active in the background.

![Antigravity IDE with the network_security file tree on the left next to Serverpod App Studio logs and phone preview on the right](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/c8e8a153-710d-4ee7-b7a2-c28c57fe735c.png)

Before sending our first prompt, let’s understand what [<VPIcon icon="iconfont icon-mcp"/>MCP (the Model Context Protocol)](https://modelcontextprotocol.io/docs/) does under the hood here.

By default, a coding agent can only edit text files. Because App Studio bundles and pre-configures both the `serverpod` and `dart` MCP servers inside the project, your editor gets a live two-way bridge into App Studio. The agent can inspect real-time server logs, generate and apply PostgreSQL migrations, analyze Dart types, and hot-restart your mobile preview automatically!

When Antigravity opens the project for the first time, approve workspace trust / enable the `serverpod-local` project plugin if prompted.

You can verify at any time via `⌘ + Shift + P` (`Ctrl + Shift + P` on Windows) `Antigravity: Manage MCP Servers` (or `... → MCP Servers`) that all **24 active tools** (`dart 14/14` and `serverpod 10/10`) are connected and ready:

Tip: If you previously installed an older global Serverpod CLI years ago via `dart pub global activate`, run `dart pub global deactivate serverpod_cli` once so App Studio’s bundled `4.1.2+` binary is used.

The `Publish to Cloud` button deploys your backend, database, and Flutter web app to [Serverpod Cloud](https://serverpod.dev/cloud). We'll use this at the end of the tutorial.

![Serverpod App Studio top bar with a red arrow to the Publish to Cloud button](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/b1d40467-139e-4425-a1b1-9b9607b403c6.png)

Under the hood, App Studio created a clean Dart monorepo inside **network_security/**:

- **network_security_client**: Auto-generated type-safe client protocol code (never edit this manually).

![Expanded network_security_client folder in the IDE file explorer with lib, doc, and pubspec.yaml](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/27ae8c61-f211-4611-9a98-59514b8a1bc8.png)

- **network_security_flutter**: Your Flutter frontend application.

![Expanded network_security_flutter folder in the IDE file explorer with platform folders, assets, lib, and test](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/7bb99529-f826-46ee-a805-e678bb022424.png)

- **network_security_server**: Your Dart backend, database models, and A2A security agents.

![Expanded network_security_server folder in the IDE file explorer with bin, config, lib, migrations, test, and web](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/677b2553-647d-4471-a440-e7d4fbb930de.png)

In the root of <VPIcon icon="fas fa-folder-open"/>`network_security/`, App Studio also generated an <VPIcon icon="fa-brands fa-markdown"/>`AGENTS.md` instruction file along with an <VPIcon icon="fas fa-folder-open"/>`.agents/` directory containing 40+ Serverpod/Flutter skills and a local MCP server plugin.

---

## How to Build a Liquid Glass and Bento Grid Monitor from a Single Prompt

Instead of manually scaffolding boilerplate files, let’s put our full-stack agentic setup to work, starting with a modern UI and a working PostgreSQL backend before we wire up external LLM keys.

For the visual design, we'll combine two modern UI directions that fit a security dashboard naturally:

- **Liquid Glass:** Moving beyond flat frosted blurs, optical glass surfaces use crisp specular top-edge highlights, subtle surface tints, and tactile motion that stays readable in both dark and pearl-light themes.
- **Asymmetric Bento Grid:** Rather than a monotonous vertical list, modular rounded Bento tiles group our spatial radar, expandable alert slot, and individual apartment devices into a scannable layout.

Send this concise product brief in your AI editor chat:

```plaintext
Let's build the initial full-stack Home Network Monitor inside this Serverpod workspace using a 2026 Liquid Glass + Bento Grid aesthetic (save AI/LLM integration for the next step).

Product & UI vision:
Design an asymmetric Bento Grid dashboard with Liquid Glass surfaces (optical translucency, crisp specular top-edge highlights, monospaced technical readouts for IPs/bandwidth, and springy physics) supporting both Dark Mode and a crisp pearl-frost Light Mode (`ThemeMode.system`). Pulling or swiping across the radar tile scans the apartment and animates tiles into place for every device at home: Apple Watch Ultra, two iPhones, a guest Android phone, MacBook Pro, Living Room Smart Cam, Apple TV, and Robot Vacuum. Tapping or swiping a tile lets me quarantine or restore that device instantly, plus leave an expandable Bento slot at the top for live security alerts.

Full-stack behavior:
Create the Serverpod `.spy.yaml` models (`NetworkDevice` and `SecurityIncident`), apply the PostgreSQL migration, and expose an endpoint to scan/seed the apartment devices, fetch live status, and persist quarantine toggles in PostgreSQL. Share a concise architecture outline first, wait for my go-ahead, and once implemented, hot-restart the App Studio preview.
```

Once you approve the plan, the agent creates the backend schema, runs the PostgreSQL migration through the serverpod MCP server, builds the custom Bento widgets, and triggers a hot restart in App Studio.

![Home Network Sentinel in dark mode inside Serverpod App Studio with three live security alerts and Quarantine Node buttons](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/dfc9410f-566f-45c9-9048-95a176792d27.png)

Try clicking the **Sun / Moon** icon in the top-right preview bar of App Studio. Because we set ThemeMode.system with dedicated light and dark glass tokens, the entire radar and Bento grid adapts instantaneously to a bright pearl-glass theme:

![Home Network Sentinel in light pearl-glass mode inside Serverpod App Studio with the LIVE LAN toggle, Shield Nominal status, and Wi-Fi sonar radar](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/fa66490a-f928-451d-a656-982ff5484887.png)

### Verifying What the Agent Built on the Backend

Before moving on, always perform a quick engineering sanity check in the Explorer tree. Inside <VPIcon icon="fas fa-folder-open"/>`network_security_server/lib/src/models`/, you'll find the strongly-typed Serverpod YAML models, such as <VPIcon icon="iconfont icon-yaml"/>`network_device.spy.yaml`:

```yaml title="network_security_server/lib/src/models/network_device.spy.yaml"
class: NetworkDevice
table: network_device
fields:
  ownerUserId: UuidValue?
  scanMode: String, default='demo'
  connectionType: String, default='wifi'
  proximityMeters: double?
  deviceKey: String
  name: String
  deviceType: String
  room: String
  ipAddress: String
  macAddress: String
  vendor: String
  bandwidthMbps: double
  signalStrengthDbm: int
  latencyMs: int
  openPortsSummary: String
  isOnline: bool, default=true
  isQuarantined: bool, default=false
  threatScore: int, default=0
  statusNote: String
  lastScanAt: DateTime, default=now
```

Declaring **table: network_device** instructed Serverpod to create a real PostgreSQL table and generate matching Dart classes across both `network_security_server` and `network_security_client`. When you swipe a tile to quarantine a device, `NetworkEndpoint.toggleQuarantine()` updates the row directly in PostgreSQL, meaning quarantined devices stay isolated across app restarts.

### Real Dual-Band Wi-Fi & Bluetooth/BLE Home Scanning

Simulated demo data is great for testing layouts, but we want a tool we can genuinely open every morning to see what's connected inside our own apartment, without digging through a clunky router admin page.

**Important note about GDPR, privacy, and network ethics:** Only run live network discovery inside a private home Wi-Fi network that you own or administer. Under GDPR and European cybersecurity laws (`such as Germany’s § 202a/202c StGB`), you must never probe or scan devices on public, hotel, conference, or neighbor networks. Always default to Demo Lab mode when presenting on shared networks or deploying to the cloud.

Send this follow-up prompt to upgrade the scanner with both Dual-Band support and a LIVE LAN / DEMO LAB mode switcher:

```plaintext
Upgrade the Home Network Monitor with a Dual-Band Live Home Scanner (`LIVE LAN`) alongside our safe `DEMO LAB` mode:

1. Local Wi-Fi + Bluetooth/BLE Discovery (`network_security_server`):
   - In `LIVE LAN` mode, detect our private `/24` home Wi-Fi interface (`NetworkInterface.list()`), read local `arp -a` and Bonjour (`dns-sd`) entries to identify our home router gateway, Macs, Windows PCs, and iPhones.
   - Add macOS Bluetooth & passive BLE inspection (`system_profiler SPBluetoothDataType -json` + a lightweight `CoreBluetooth` helper) to detect paired accessories, nearby Apple Watch BLE Continuity advertisements with estimated proximity in meters from RSSI, and confirm host Bluetooth `discoverable` is off.
   - Automatically fall back to `DEMO LAB` mode when deployed to Serverpod Cloud where no private home LAN exists.

2. UI Switcher (`network_security_flutter`):
   - Add a Liquid Glass `LIVE LAN` / `DEMO LAB` toggle pill at the top and display `WI-FI` vs `BT / BLE` badges on radar blips and Bento tiles.
```

![Serverpod App Studio phone preview of Home Network Sentinel in LIVE LAN mode next to the Antigravity chat panel with the real LAN scanner prompt](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/8f4129b8-c887-436f-9090-2f892278b698.png)

Right away in `LIVE LAN` mode, the radar surfaces the home Wi-Fi router gateway, the active MacBook Pro, Windows machines on the LAN (desktop-...), household iPhones, and paired Bluetooth devices.

---

## How to Integrate Gemini and Build the A2A Pipeline

With our Dual-Band Home Sonar capturing live Wi-Fi and Bluetooth telemetry, it's time to wake up that `AI COPILOT` slot at the top of the screen and wire in a real multi-agent system on our Serverpod backend.

First of all we need to create a Gemini API key (and understand why Serverpod uses passwords.yaml instead of .env).

If you come from Node.js, Python, or standard Flutter projects, you're probably used to storing API keys in an .env file added to .gitignore. Storing secrets in a YAML file might look unusual at first. So is it actually safe?

Yes. In Serverpod, <VPIcon icon="fas fa-folder-open"/>`network_security_server/config/`<VPIcon icon="iconfont icon-yaml"/>`passwords.yaml is the framework’s built-in, environment-aware equivalent of .env:

- It's Git-ignored out of the box: Open <VPIcon icon="fas fa-folder-open"/>`network_security_server/`<VPIcon icon="iconfont icon-git"/>`.gitignore` and you'll see config/passwords.yaml already listed there (notice how the file name appears dimmed in your IDE Explorer). Your keys are never committed to GitHub.
- Environment separation: A single file cleanly separates `development:`, `staging:`, and `production:` secrets. Also, in production containers, any entry can also be overridden via standard SERVERPOD_PASSWORD_ environment variables.

Let’s generate a Gemini API key and register it step by step:

First, open Google AI Studio ([<VPIcon icon="fa-brands fa-google"/>`aistudio.google.com/apikey`](http://aistudio.google.com/apikey)) in your browser and sign in with your Google account. Click **Create API key**, choose Create API key in new project (or select an existing Google Cloud project), and click Copy once your AIzaSy... key is generated.

![Google AI Studio API Keys page with a red arrow to the Create API key button](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/6e8ed1e2-7c3e-44ea-a63d-49f68c2e54f3.png)

Then in the **Create a new key** modal, if the project dropdown says `No Cloud Projects Available`, click the dropdown and select `+ Create project`.

Now name your container project. In my example it's `network-security`. Then click `Create project`.

![Google AI Studio Create a new project dialog with network-security in the project name field and a Create project button](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/e85393da-5524-445d-9cc3-fe67732d3142.png)

Once AI Studio switches to your new `network-security` project view, click `Create API key` to generate the key inside that project.

![Google AI Studio API Keys page filtered by the network-security project with a Create API key button](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/e1ed1482-dca5-4fec-8817-72d81b976c06.png)

Then in the **API key details** dialog, click `Copy key` in the bottom-right corner.

![Google AI Studio API key details dialog with a masked Gemini API key and a red arrow to the Copy key button](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/dab1e950-94cc-44e8-a8bc-1cc424686d17.png)

Back in your AI editor, expand `network_security_server`, go to `config` in the Explorer sidebar, and open `passwords.yaml`.

By default, Serverpod only generates internal keys here (`database`, `redis`, `serviceSecret`, and JWT secrets), so `geminiApiKey` **doesn't exist yet**. Scroll to the `development:` block, create a brand-new `geminiApiKey` key indented with **two spaces** right below `redis:`, and paste your copied key inside single quotes:

```yaml title="/network_security/network_security_server/config/passwords.yaml"
development:
  database: 'generated_db_serverpod'
  redis: 'generated_by_serverpod'
  geminiApiKey: 'YOUR_COPIED_GEMINI_API_KEY'
```

Then save the file (`⌘ + S` on Mac / `Ctrl + S` on Windows) and click the lightning bolt `⚡` (Hot Restart) in the top-right corner of Serverpod App Studio so the running server loads your new `geminiApiKey` variable into `session.passwords['geminiApiKey']`.

![passwords.yaml open in the IDE under network_security_server/config with a masked geminiApiKey entry under development](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/fec40505-3e48-4ee0-a4cc-beca7e414900.png)

Lastly, we need to prompt the multi-agent A2A pipeline on the backend.

Because the legacy `google_generative_ai` package is deprecated, our Dart server uses Google’s official [<VPIcon icon="fa-brands fa-dart-lang"/>genkit](https://pub.dev/packages/genkit) and [<VPIcon icon="fa-brands fa-dart-lang"/>genkit_google_genai](https://pub.dev/packages/genkit_google_genai) packages.

Instead of feeding every device into one giant prompt, we'll structure two cooperating specialists following the **A2A v1.0** specification:

- `SnifferTriageAgent` **(**`gemini-4-hydrogen`**)** quickly inspects the current snapshot of Wi-Fi and Bluetooth devices, separating routine household gadgets (such as a known MacBook Pro or paired Magic Mouse) from ambiguous or risky nodes (multiple unnamed iPhone entries, an unfamiliar `DESKTOP-...` host, or exposed ports).
- `ThreatAnalysisAgent` **(**`gemini-4-carbon`**)** receives an A2A `Task` containing only the flagged anomalies, performs deep cybersecurity reasoning (for instance, distinguishing harmless Apple Private Wi-Fi MAC rotation from an actual rogue device), and emits a structured `Artifact` with recommended actions.

We'll combine `Gemini 4 Hydrogen` for fast telemetry triage with `Gemini 4 Carbon` for deep cybersecurity reasoning.

Send this prompt in your AI editor chat:

```plaintext
Now let's wire up a real multi-agent A2A v1.0 security pipeline on `network_security_server` powered by `genkit` and `genkit_google_genai`:

1. Dependencies & Secrets:
   - Add `genkit` and `genkit_google_genai` to <VPIcon icon="fas fa-folder-open"/>`network_security_server/pubspec.yaml` and read the API key securely via `session.passwords['geminiApiKey']`.

2. A2A v1.0 Specialist Agents (`lib/src/agents/`):
   - Expose self-describing `AgentCard` manifests (with `supportedInterfaces`, `capabilities`, and `skills`) and track delegated analysis using A2A `Task` states (`TASK_STATE_SUBMITTED` → `TASK_STATE_WORKING` → `TASK_STATE_AUTH_REQUIRED` / `TASK_STATE_COMPLETED`) and `Artifact` outputs.
   - `SnifferTriageAgent` (using fast `gemini-4-hydrogen`, with graceful fallback to `gemini-3.5-flash-lite` if needed): triages the latest `NetworkDevice` rows from PostgreSQL and filters benign vs. suspicious Wi-Fi/BLE nodes.
   - `ThreatAnalysisAgent` (using `gemini-4-carbon`): receives the A2A task for suspicious nodes, evaluates real-world home risks (e.g., anonymized `iPhone` / rotating Apple Watch MACs vs. exposed ports or unknown hosts), pauses in `TASK_STATE_AUTH_REQUIRED` when quarantine needs human confirmation, and stores verified `SecurityIncident` records in PostgreSQL.

Share a short plan first, implement, run `dart analyze`, apply any migrations via Serverpod MCP, and `hot_restart` App Studio.
```

Once applied, open the generated agent service in Explorer to verify how cleanly `Genkit` separates our fast triage model from `gemini-4-carbon`:

```dart
final ai = Genkit(
  plugins: [googleAI(apiKey: apiKey)],
);

// Fast first-pass filter for routine household Wi-Fi & Bluetooth nodes
final triageResponse = await ai.generate(
  model: googleAI.gemini('gemini-4-hydrogen'),
  prompt: triagePrompt,
);

// Deep cybersecurity reasoning invoked ONLY when anomalies are present
final threatResponse = await ai.generate(
  model: googleAI.gemini('gemini-4-carbon'),
  prompt: structuredA2ATaskPayload,
);
```

---

## How to Stream Dynamic Incident Surfaces with A2UI v1.0 (`a2ui_flutter`)

Now that our backend agents produce verified `Artifact` reports, how should the `AI COPILOT` slot at the top of our Flutter dashboard present them?

Instead of dumping a wall of chat text or risking code injection with raw generated scripts, we'll render the agent’s output through [<VPIcon icon="fa-brands fa-dart-lang"/>A2UI v1.0](https://a2ui.org/) using the official [<VPIcon icon="fa-brands fa-dart-lang"/>a2ui_flutter](https://pub.dev/packages/a2ui_flutter) and [<VPIcon icon="fa-brands fa-dart-lang"/>a2ui_core](https://pub.dev/packages/a2ui_core) packages.

The Liquid Glass design system stays locked inside a native Flutter **Component Catalog**:

- The Serverpod streaming endpoint opens a real-time channel to Flutter and yields declarative JSON envelopes (`createSurface` followed by `updateComponents` starting at `"id": "root"`).
- As chunks arrive over the stream, `a2ui_flutter` progressively mounts pre-approved Liquid Glass widgets, such as an interactive *Quarantine Approval Card* (`ThreatQuarantineCard`) when an A2A task pauses in `TASK_STATE_AUTH_REQUIRED`, or a *Privacy MAC Explanation Card* (`DeviceIdentityInsightCard`) when multiple iPhone entries turn out to be benign.
- Tapping `CONFIRM QUARANTINE` on that surface (in `DEMO LAB` mode where simulated vulnerable devices appear) sends human confirmation back to Serverpod to isolate the device in PostgreSQL.

Send this prompt to wire the live A2UI stream to the `AI COPILOT` button:

```plaintext
Complete the UI integration by connecting the `AI COPILOT` button in `network_security_flutter` to our Serverpod A2A pipeline using A2UI v1.0 (`a2ui_flutter` and `a2ui_core`):

1. Streaming Serverpod Endpoint:
   - Add a streaming method on `NetworkEndpoint` that runs the A2A `SnifferTriageAgent` → `ThreatAnalysisAgent` pipeline on the current home devices and progressively yields A2UI v1.0 JSON messages (`createSurface`, `updateComponents` starting from `"id": "root"`, and live status updates).

2. Locked Native Catalog (`network_security_flutter`):
   - Register Liquid Glass catalog components matching our Light & Dark Bento theme (Threat Quarantine Card with human-in-the-loop CONFIRM QUARANTINE and MARK SAFE actions, Device Identity / Private-MAC Insight Card, and All-Clear Shield Summary).
   - Render the streamed surface inside the expandable `AI COPILOT` Bento slot so tapping `AI COPILOT` builds a tailored native control panel in real time.

Run `dart analyze` and `hot_restart` App Studio when finished.
```

![Serverpod App Studio with server logs on the left and Home Network Sentinel in dark mode with the AI COPILOT A2UI v1.0 card](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/04e87502-dc98-4058-aa23-4e4834250b12.png)

Tap `AI COPILOT` in your App Studio preview and watch the streaming loop in action:

![Home Network Sentinel in Serverpod App Studio with the SnifferTriageAgent status card and the STREAMING badge underlined in red](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/a44240a2-f5fd-4f9b-8a79-3e7ec6e9bb60.png)

Within seconds, the triage agent filters your normal devices, `gemini-4-carbon` evaluates any flagged nodes, and `a2ui_flutter` assembles a crisp Liquid Glass control surface right inside the dashboard.

![Home Network Sentinel in Serverpod App Studio with a completed SnifferTriageAgent audit, Apartment Mesh Shield Nominal card, and verified home device cards](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/7b7186fb-11f2-4e49-8ed8-ef29b55b0c5f.png)

---

## How to Deploy to Serverpod Cloud: When and How to Use `Publish to Cloud`

Throughout the tutorial, you've probably noticed the `Publish to Cloud` button sitting in the top-right toolbar of Serverpod App Studio.

![Serverpod App Studio top bar with a red arrow to the Publish to Cloud button above the Home Network Sentinel light mode preview](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/2bd9c9a3-1f39-48ee-9d23-f4b235ab47ed.png)

A common question for first-time builders is: *when should I click it, and what actually happens when I deploy?*

### Local Preview vs. Cloud Deployment

While building in Serverpod App Studio, the PostgreSQL database, Dart backend, and Flutter preview run strictly on `localhost` on the local machine. That provides 1-second hot restarts (`⚡`) and direct access to private home Wi-Fi (`LIVE LAN` mode). But closing the laptop stops the server, and nobody else can open the app from a link.

Click `Publish to Cloud` at the very end, once all features and agents are tested locally:

- Managed full-stack hosting: Serverpod Cloud provisions a production PostgreSQL database, applies migrations, hosts the Dart backend over HTTPS, and publishes the compiled Flutter web app to a public URL.
- Automatic `DEMO LAB` fallback: Because a cloud server runs in a remote data center rather than behind a home Wi-Fi router, the deployed app automatically serves the safe `DEMO LAB` mode to web visitors while private home IP addresses stay strictly local.
- Easy updates anytime: Deployment is never a one-time lock-in. Whenever new features are ready, clicking `Publish to Cloud` again updates the live site in a couple of minutes.

### Publishing Step by Step

To start, click `Publish to Cloud` in the top-right corner of Serverpod App Studio. App Studio opens the Publish to Serverpod Cloud modal and automatically runs serverpod cloud launch right in its built-in terminal.

![Serverpod App Studio top bar with a red arrow to the Publish to Cloud button](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/77e86a01-43e5-42f9-8775-f5bcc953b887.png)

For a first-time project setup (right inside the modal terminal): On the very first deployment, sign in to Serverpod Cloud in the browser tab that opens (redeeming any starter voucher in the console first), then type `Y` and press `Enter` when asked `Open the browser and create a new Serverpod Cloud project? [Y/n]:`.

Tip: If Chrome has multiple Google accounts signed in, make sure the browser tab signs in with the **same email** where the Serverpod Cloud plan or voucher is active (otherwise setup stops with `You are not authorized to perform this action`).

Next, select the Gemini API secret for cloud upload. Because `config/passwords.yaml` stays local (ignored by Git for security), local secrets are never committed to source control. Instead, the launch wizard automatically detects custom entries in `config/passwords.yaml` and prompts inside the modal terminal to copy them securely to Serverpod Cloud.

Press `Space` first so `[ ]` changes to `[x] geminiApiKey`, then press `Enter` to confirm.

![Publish to Serverpod Cloud terminal modal with serverpod cloud launch pre-deploy scripts for gdg-munster-demo](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/03da443e-ab91-43cc-bd0e-bed9b12b6353.png)

Then watch the automated build and click straight into your live app. App Studio automatically generates protocol bindings (`(1/2) serverpod generate`), compiles the Flutter web bundle (`(2/2) serverpod run flutter_build`), uploads the project, and deploys it to Serverpod Cloud.

Once rollout completes, the modal switches to a clean `Published to Serverpod Cloud` summary card (`Done -- <project-id>`) with three clickable `↗` links: `Web`, `API`, and `Insights`.

![Published to Serverpod Cloud confirmation dialog with clickable three links: first to the Web, second to the API, and third to the Insights link for gdg-munster-demo](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/8449cb05-ac6c-44d0-a741-9612acc1092e.png)

Click the Web ↗ link right inside the card (or explore our live public sandbox at [https://gdg-munster-demo.serverpod.space/](https://gdg-munster-demo.serverpod.space/). It runs strictly in safe DEMO LAB mode and never scans visitor networks). The full-stack Agentic Home Network Security Monitor is now live in the cloud!

![Deployed Home Network Sentinel web app opened in Chrome at gdg-munster-demo.serverpod.space with the Shield Nominal bar, AI Copilot panel, radar tile, and live host node card](https://cdn.hashnode.com/uploads/covers/689b10c0368d295208341784/be22d314-7f08-4bd3-a1b8-1bb12c9cd7d8.png)

Note: After the initial setup, clicking `Publish to Cloud` in App Studio automatically deploys the latest code changes. To rotate an API key later, run `serverpod cloud password set geminiApiKey "YOUR_NEW_KEY"` in the editor terminal.

---

## Conclusion

In this tutorial, we went beyond a basic text chatbot and built a real-world Agentic Home Network Security Monitor.

Along the way, you learned about:

- How MCP, A2A, and A2UI turned regular LLMs into smart agents
- How to install Serverpod App Studio and create a full-stack project with Antigravity
- How to build the network monitor UI and local scanner from prompts
- How to integrate Gemini on the Serverpod backend
- How to upgrade the app with A2A multi-agent workflows and live A2UI screens

I hope you find this tutorial fun and useful!

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "How to Build an Agentic Home Network Security System with A2A, A2UI, Flutter, Serverpod 4 and Antigravity",
  "desc": "If you find it hard to imagine that you can build and deploy a full-stack app in 10 minutes with a working back-end, then this tutorial is for you. Here, we'll work through a practical example and bui",
  "link": "https://chanhi2000.github.io/bookshelf/freecodecamp.org/how-to-build-an-agentic-home-network-security-system.html",
  "logo": "https://cdn.freecodecamp.org/universal/favicons/favicon.ico",
  "background": "rgba(10,10,35,0.2)"
}
```
