---
lang: en-US
title: "I Gave Claude Code Its Own VPS and Locked It in a Sandbox"
description: "Article(s) > I Gave Claude Code Its Own VPS and Locked It in a Sandbox"
icon: iconfont icon-claude
category:
  - Node.js
  - DevOps
  - Docker
  - AI
  - LLM
  - Anthropic
  - Claude
  - Article(s)
tag:
  - blog
  - milanjovanovic.tech
  - node
  - nodejs
  - node-js
  - devops
  - docker
  - ai
  - artificial-intelligence
  - llm
  - large-language-models
  - anthropic
  - claude
head:
  - - meta:
    - property: og:title
      content: "Article(s) > I Gave Claude Code Its Own VPS and Locked It in a Sandbox"
    - property: og:description
      content: "I Gave Claude Code Its Own VPS and Locked It in a Sandbox"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/milanjovanovic.tech/claude-code-sandbox-vps.html
prev: /programming/cs/articles/README.md
date: 2026-11-28
isOriginal: false
author: Milan Jovanović
cover: https://milanjovanovic.tech/blog-covers/mnw_222.png
---

# {{ $frontmatter.title }} 관련

```component VPCard
{
  "title": "Node.js > Article(s)",
  "desc": "Article(s)",
  "link": "/programming/js-node/articles/README.md",
  "logo": "/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

```component VPCard
{
  "title": "Docker > Article(s)",
  "desc": "Article(s)",
  "link": "/devops/docker/articles/README.md",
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

[[toc]]

---

<SiteInfo
  name="I Gave Claude Code Its Own VPS and Locked It in a Sandbox"
  desc="Claude Code can work unattended on a VPS if it runs in a sandbox. I set it up in a Docker dev container on an Ubuntu VPS, with a firewall that only allows the…"
  url="https://milanjovanovic.tech/blog/claude-code-sandbox-vps"
  logo="/assets/image/milanjovanovic.tech/favicon.png"
  preview="https://milanjovanovic.tech/blog-covers/mnw_222.png"/>

You can run [<VPIcon icon="iconfont icon-claude"/>Claude Code](https://code.claude.com/docs/en/overview) unattended on a VPS by putting it in a Docker **dev container** with a default-deny firewall, where it works without permission prompts. It only sees the repo you mount into it, and its web traffic only reaches the hosts you allow. **Remote Control** lets you send it tasks from your phone.

Where do you run Claude Code today? For most of us, it's the laptop that also holds our SSH keys, cloud credentials, and every repo we can push to. I think that's the wrong place for an agent, especially on commercial work. When I let [**nine AI agents rebuild a .NET app**](/milanjovanovic.tech/ai-agents-rebuild-dotnet-app.md) on my machine, one of them ran a bad git command in my main checkout and deleted an untracked file.

I also want to give Claude a task, close my laptop, and check on it from my phone. So I gave it its own VPS.

From my phone, I asked it to build a live dashboard of that server. In under three minutes, the dashboard was running.

![My phone prompt next to the finished dashboard at localhost:5080, with CPU at 61%.](https://milanjovanovic.tech/blogs/mnw_222/phone_to_dashboard.png)

Claude never stopped to ask for permission, because I turned the prompts off. I only do that because it runs in a [**locked-down Docker container**](/milanjovanovic.tech/claude-code-sandbox-vs-dev-container.md).

My phone doesn't connect to the server. Both of them talk to Anthropic's servers:

![The phone and the VPS each connect out to Anthropic's servers. Neither connects to the other.](https://milanjovanovic.tech/blogs/mnw_222/remote_control_path.png)

If you'd rather watch, I walk through the setup in [<VPIcon icon="fa-brands fa-youtube"/>Stop Running Claude Code on Your Laptop](https://youtu.be/Wg9l-ObI90w).

---

## Step 1: Prepare the Server

You need an Ubuntu VPS and a non-root user that logs in with an SSH key. I use Hetzner with Ubuntu 24.04, and my [**Ubuntu hardening guide**](/milanjovanovic.tech/ubuntu-server-hardening.md) covers the user setup.

Claude Code's [<VPIcon icon="iconfont icon-claude"/>system requirements](https://code.claude.com/docs/en/setup#system-requirements) ask for at least 4 GB of RAM, but that's for Claude Code alone. The app it builds runs on the same server, and `dotnet build`, the tests, and a database all compete for memory and CPU, so give it more if you can.

Install Docker with [<VPIcon icon="fa-brands fa-docker"/>Docker's apt steps](https://docs.docker.com/engine/install/ubuntu/). Then add your user to the `docker` group and install the [**Dev Containers CLI**](/milanjovanovic.tech/claude-code-devcontainer-cli.md), which runs dev containers without VS Code:

```sh
sudo usermod -aG docker $USER

# The CLI requires Node 20 or later, and Ubuntu 24.04's package is Node 18
curl -fsSL https://deb.nodesource.com/setup_26.x | sudo bash -
sudo apt-get install -y nodejs
sudo npm install -g @devcontainers/cli
```

Log out and back in, so your shell picks up the `docker` group. Anyone in that group can get root on the host, so keep this user to yourself.

---

## Step 2: Add the Dev Container

A **dev container** is a Docker container you develop in, described by a <VPIcon icon="fas fa-folder-open"/>`.devcontainer` folder in your repo.

Mine has three files, based on Anthropic's [reference container (<VPIcon icon="iconfont icon-github"/>`anthropics/claude-code`)](https://github.com/anthropics/claude-code/tree/main/.devcontainer) and changed for .NET 11. You can [<VPIcon icon="fas fa-file-zipper"/>download all three**](https://milanjovanovic.tech/code/mnw_222.zip). The settings that matter are in <VPIcon icon="iconfont icon-json"/>`devcontainer.json`:

```json title="devcontainer.json"
{
  "name": "claude-sandbox",
  "build": { "dockerfile": "Dockerfile" },
  "runArgs": ["--cap-add=NET_ADMIN", "--cap-add=NET_RAW"],
  "remoteUser": "claude",
  "mounts": [
    "source=claude-config-${devcontainerId},target=/home/claude/.claude,type=volume",
    "source=${localWorkspaceFolder}/.devcontainer,target=/workspace/.devcontainer,type=bind,readonly"
  ],
  "containerEnv": {
    "CLAUDE_CONFIG_DIR": "/home/claude/.claude",
    "DISABLE_AUTOUPDATER": "1"
  },
  "workspaceMount": "source=${localWorkspaceFolder},target=/workspace,type=bind",
  "workspaceFolder": "/workspace",
  "postStartCommand": "sudo /usr/local/bin/init-firewall.sh",
  "waitFor": "postStartCommand"
}
```

Claude runs as a non-root `claude` user, because it [**refuses to skip permissions as root**](/milanjovanovic.tech/claude-code-dangerously-skip-permissions.md). The two `--cap-add` flags let the container set up its own firewall, and `postStartCommand` runs the firewall script on every start. The volume keeps your Claude login across rebuilds, and the read-only mount stops the agent from editing its own sandbox.

The Dockerfile installs Claude Code in the image, so the only Claude on the VPS is the one in the container.

Clone your repo on the server, copy the <VPIcon icon="fas fa-folder-open"/>`.devcontainer` folder into its root, and start the container:

```sh
devcontainer up --workspace-folder .
```

The [**firewall**](/milanjovanovic.tech/claude-code-devcontainer-firewall.md) blocks outbound web traffic except a short list of hosts. Then it checks that `example.com` fails and GitHub works.

![Firewall output with five allowed hosts, a blocked example.com, and a working api.github.com.](https://milanjovanovic.tech/blogs/mnw_222/devcontainer_up_firewall.png)

---

## Step 3: Log In Once

Start Claude inside the container and pick **Claude account with subscription**:

```sh
devcontainer exec --workspace-folder . claude
```

There's no browser on the server, so Claude prints a login URL. Open it on your laptop, click **Authorize**, and paste the code it gives you back into the terminal:

![The sign-in URL in the terminal, next to the browser page where I authorize Claude Code.](https://milanjovanovic.tech/blogs/mnw_222/devcontainer_login.png)

Claude saves [**the login**](/milanjovanovic.tech/claude-code-devcontainer-login.md) in the volume, so you only do this once. Type `/exit` once Claude starts, because a session started this way ends when you close SSH.

---

## Step 4: Start Remote Control in tmux

[**Remote Control**](/milanjovanovic.tech/claude-code-remote-control-vps.md) connects a Claude Code session on your server to the Claude app on your phone. It needs the subscription login from Step 3, not an API key.

Someone told me this gets your account banned. I found no rule against it, and the [<VPIcon icon="iconfont icon-claude"/>Remote Control docs](https://code.claude.com/docs/en/remote-control) cover exactly this setup. Use the [<VPIcon icon="iconfont icon-claude"/>unmodified Claude Code](https://code.claude.com/docs/en/legal-and-compliance) with your own account.

Start the session inside [**tmux**](/milanjovanovic.tech/claude-code-tmux.md), so it keeps running after you close SSH:

```sh
tmux new -s claude 'devcontainer exec --workspace-folder . \
claude --remote-control claude-vps --permission-mode bypassPermissions'
```

Accept Remote Control and the bypass mode warning if it asks:

![Claude Code running in tmux, with Remote Control and bypass permissions on.](https://milanjovanovic.tech/blogs/mnw_222/claude_tmux.png)

I opened the Claude app, and `claude-vps` was in the **Code** tab with the same conversation:

![The claude-vps session in the Code tab, with Claude describing the repo's firewall.](https://milanjovanovic.tech/blogs/mnw_222/phone_session.png)

Press <kbd>Ctrl</kbd>+<kbd>b</kbd>, then <kbd>d</kbd>, to detach, and close SSH. The session keeps running, and `tmux attach -t claude` brings you back to it.

---

## Step 5: Give It Work From Your Phone

My first task was the dashboard from the start of this issue, a .NET 11 app that shows the server's CPU, memory, and the commands Claude runs. It listens on port 5080 inside the container, and that port isn't published, so I opened it through an SSH tunnel to the container's IP address:

```sh
# On the VPS
docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' <container>

# On your laptop
ssh -N -L 5080:172.17.0.2:5080 agent@your-vps
```

Nobody else on the internet can reach the dashboard.

![An SSH tunnel from my laptop reaches the dashboard in the container. Port 5080 is not published.](https://milanjovanovic.tech/blogs/mnw_222/ssh_tunnel.png)

Then I sent a second task, a .NET 11 Minimal API with a test project. About a minute later, three tests passed.

![I ask for a .NET 11 API with tests, and Claude reports Passed 3.](https://milanjovanovic.tech/blogs/mnw_222/phone_tests_passed.png)

---

## How Much of the Internet Should It Get?

My firewall allows Anthropic, GitHub, and NuGet. But Claude also needs the web now and then, for example to read the docs of a library that changed after its training data.

Claude Code has two web tools, and the firewall treats them differently:

![WebSearch goes through the Anthropic API. WebFetch connects from the container and only reaches allowlisted hosts.](https://milanjovanovic.tech/blogs/mnw_222/web_access.png)

**WebSearch** runs on [<VPIcon icon="iconfont icon-claude"/>Anthropic's search backend](https://code.claude.com/docs/en/tools-reference#websearch-tool-behavior) and returns titles and URLs. The container only talks to the Anthropic API, so search works behind this firewall as it is.

**WebFetch** reads the page itself, and that request goes out from the container. The firewall rejects it for any host that isn't on the list.

So these are my defaults:

1. Allow what the work needs: Anthropic, your git host, and your package registry.
2. Leave WebSearch on, since it finds pages without a firewall change.
3. Add a documentation site when Claude needs to read it, one at a time.

For .NET, that's usually `learn.microsoft.com`. Add it to the `DOMAINS` list in `init-firewall.sh` (GitHub isn't there, because the script loads GitHub's address ranges from its API):

```sh
DOMAINS=("api.anthropic.com" "claude.ai" "claude.com" "platform.claude.com" "api.nuget.org" "learn.microsoft.com")
```

The script looks each name up again every 10 seconds, because sites behind a CDN change addresses. It's copied into the image, so rebuild the container and start the tmux session from Step 4 again:

```sh
devcontainer up --workspace-folder . --remove-existing-container
```

Opening the whole web would save you that step, but I keep the list short. With bypass permissions on, nothing asks before a request goes out. Data from the container can reach any host on the list, and this firewall also leaves SSH and DNS open. Anthropic recommends this mode only in [<VPIcon icon="iconfont icon-claude"/>isolated environments without internet access](https://code.claude.com/docs/en/permission-modes#skip-all-checks-with-bypasspermissions-mode), so I only point it at repos I trust.

---

## Summary

Set up the dev container and the firewall before you give Claude any work. Then start Remote Control inside tmux, so you can hand it a task from your phone and close the laptop.

The [<VPIcon icon="fas fa-file-zipper"/>complete dev container](https://milanjovanovic.tech/code/mnw_222.zip) has the Dockerfile and the full firewall script, which also switches the default policy to drop if any step of the setup fails.

If you want to run more of your own infrastructure on a VPS, I cover the server side in [**Pragmatic Self-Hosting**](/milanjovanovic.tech/pragmatic-self-hosting/README.md).

---

## Frequently Asked Questions

::: details Why run Claude Code in a dev container instead of directly on the VPS?

So it can work without permission prompts in a box you control. Claude Code is installed only in the container image, runs as a non-root user, sees only the mounted repo, and reaches only the hosts on the firewall allowlist. The Claude Code docs recommend bypass permissions mode only in isolated environments like containers and VMs.

:::

::: details How do I control Claude Code on a server from my phone?

Start claude `--remote-control` inside tmux on the server, then open the session in the Code tab of the Claude mobile app or at claude.ai/code. The server only makes outbound HTTPS calls to the Anthropic API, so no inbound port is needed.

:::

::: details Can Claude Code search the web from inside a firewalled container?

Yes. WebSearch runs on Anthropic's search backend, so the container only talks to the Anthropic API, and you get back titles and URLs. WebFetch is different. It requests the page from the container, so the firewall blocks it for any host that isn't on the allowlist.

:::

::: details Can running Claude Code on a VPS get your account banned?

I found no rule against it. Anthropic's legal page doesn't prevent you from signing in to the unmodified Claude Code binary with your own subscription, and the Remote Control docs cover running claude on a remote machine in tmux. Anthropic's terms and usage policy do prohibit sharing your account, reselling or proxying access, and using Claude's outputs to train other AI models. Anthropic doesn't publish how it detects abuse, so I can't promise an account won't be flagged.

:::

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "I Gave Claude Code Its Own VPS and Locked It in a Sandbox",
  "desc": "Claude Code can work unattended on a VPS if it runs in a sandbox. I set it up in a Docker dev container on an Ubuntu VPS, with a firewall that only allows the…",
  "link": "https://chanhi2000.github.io/bookshelf/milanjovanovic.tech/claude-code-sandbox-vps.html",
  "logo": "/assets/image/milanjovanovic.tech/favicon.png",
  "background": "rgba(79,70,229,0.2)"
}
```
