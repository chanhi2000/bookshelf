---
lang: en-US
title: "How to Manage Context for Long-Running AI Agents"
description: "Article(s) > How to Manage Context for Long-Running AI Agents"
icon: fa-brands fa-python
category:
  - Python
  - AI
  - LLM
  - Article(s)
tag:
  - blog
  - freecodecamp.org
  - py
  - python
  - ai
  - artificial-intelligence
  - llm
  - large-language-models
head:
  - - meta:
    - property: og:title
      content: "Article(s) > How to Manage Context for Long-Running AI Agents"
    - property: og:description
      content: "How to Manage Context for Long-Running AI Agents"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/freecodecamp.org/how-to-manage-context-for-long-running-ai-agents.html
prev: /programming/py/articles/README.md
date: 2026-12-09
isOriginal: false
author:
  - name: Dami Oshun
    url: https://freecodecamp.org/news/author/ThatCoolGuy/
cover: https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/0ff26382-5886-4157-8fa1-fd963132532e.png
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
  name="How to Manage Context for Long-Running AI Agents"
  desc="If your agent has ever forgotten one of your earlier requirements, then you'll know how much of a pain it is to have to repeat yourself. You could just paste the instruction back into the chat to remi"
  url="https://freecodecamp.org/news/how-to-manage-context-for-long-running-ai-agents"
  logo="https://cdn.freecodecamp.org/universal/favicons/favicon.ico"
  preview="https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/0ff26382-5886-4157-8fa1-fd963132532e.png"/>

If your agent has ever forgotten one of your earlier requirements, then you'll know how much of a pain it is to have to repeat yourself. You could just paste the instruction back into the chat to remind the agent. But if that keeps happening, you end up having to go through every new answer and check it against the original instruction you gave the agent.

This is a lot harder to deal with in a long-running agent. It's working on the same task over multiple model calls, using tool results and prior decisions to determine what to do next. The longer it runs, the more results it accumulates, and the more tokens you'll send with each call (and the more expensive it becomes). If it misses a requirement, you'll waste time and tokens on a rerun.

Context engineering is about deciding what the app sends to the model on each call and what the agent can look up later.

In this article, you'll learn three context engineering techniques by building a bug triage agent with Google's Agent Development Kit (ADK). You'll store the task requirements in session state and save the full bug report as an artifact the agent can load when it needs it. You'll also set up compaction to summarize older parts of the conversation.

::: ㅜㅐㅅㄷ Prerequisites

- Python 3.10 or later.
- A Gemini API key from Google AI Studio.
- Familiarity with Python dictionaries and `async`/`await`.
- Ability to run scripts and set environment variables in a terminal.

This example uses ADK 2.10.0.

:::

---

## Set Up the Bug Triage Example

PocketLedger is a fictional payments app with 6 open bugs across versions 1.x and 2.x. You're going to ask the agent to summarize the 2.x bugs for an engineering lead, then ask it to drill down into the Android bugs.

The issue list contains a version 1.x Android bug on purpose. It's on the same platform as the one that follows, just outside of the version range you asked for. If it shows up in the revised summary, you'll know the agent has missed a requirement.

The table below shows where each type of information is stored and how the model accesses it.

| Information | Where it lives | How the model gets it |
| --- | --- | --- |
| Current task requirements | Session state | Inserted into the agent's instructions |
| Recent messages and tool activity | Session events | Included in the selected conversation history |
| Full bug reports | Artifacts | Loaded when the agent needs their contents |
| Older conversation | Compaction summaries | Used in place of the older events they cover |

If you ask the agent to include 1.x, the saved requirement should change. If you ask for Android only, the version limit should remain. The agent should update the field that you've changed and carry forward the others.

Create a virtual environment in an empty directory.

```sh
python3 -m venv .venv
source .venv/bin/activate
python -m pip install "google-adk==2.10.0"
```

If you're using Windows PowerShell, then activate it via `.venv\Scripts\`<VPIcon icon="iconfont icon-powershell"/>`Activate.ps1`. Set your API key in the shell.

```sh titlie=".env"
export GOOGLE_API_KEY="YOUR_GEMINI_API_KEY"
export GOOGLE_GENAI_USE_VERTEXAI=FALSE
```

In PowerShell, use `$env:GOOGLE_API_KEY` and `$env:GOOGLE_GENAI_USE_VERTEXAI` for those variables.

Create <VPIcon icon="fa-brands fa-python"/>`pocketledger.py` and then append each Python block in the order they appear.

```py title="pocketledger.py"
import asyncio
import json
import os
import re

from google.genai import types
from google.adk.agents import Agent
from google.adk.apps.app import App, EventsCompactionConfig
from google.adk.artifacts import InMemoryArtifactService
from google.adk.models import Gemini
from google.adk.runners import Runner
from google.adk.sessions import InMemorySessionService
from google.adk.tools.load_artifacts_tool import LoadArtifactsTool
from google.adk.tools.tool_context import ToolContext

MODE = os.getenv("CONTEXT_MODE", "managed")
if MODE not in {"baseline", "managed"}:
   raise ValueError("CONTEXT_MODE must be baseline or managed")

MANAGED = MODE == "managed"
MODEL = os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite")
APP_NAME = "pocketledger_triage"
USER_ID = "local_reader"

ISSUES = {
   "#377": {
       "version": "1.9.2", "platform": "Android",
       "title": "Startup crash on Android 9",
       "summary": "The app crashes while loading a missing font.",
       "error": "Resources.NotFoundException: Font resource ID 0x7f090001",
       "trace_marker": "PL377-FONT",
   },
   "#401": {
       "version": "1.8.0", "platform": "Web",
       "title": "Session expires during card payment",
       "summary": "A session timeout logs the user out during payment.",
       "error": "401 Unauthorized during POST /v1/payments/card",
       "trace_marker": "PL401-SESSION",
   },
   "#412": {
       "version": "2.3.1", "platform": "Android",
       "title": "Login crashes when fingerprint prompt is cancelled",
       "summary": "Cancelling fingerprint login causes a crash.",
       "error": "NullPointerException: BiometricResult.getToken()",
       "trace_marker": "PL412-CANCEL",
   },
   "#418": {
       "version": "2.4.0", "platform": "iOS",
       "title": "Transfer screen freezes on slow networks",
       "summary": "The transfer screen stops responding for 30 seconds.",
       "error": "Main thread blocked in TransferViewModel.confirm()",
       "trace_marker": "PL418-BLOCK",
   },
   "#425": {
       "version": "2.4.0", "platform": "Android",
       "title": "Duplicate push notifications after reinstall",
       "summary": "Each push notification arrives twice after reinstall.",
       "error": "Duplicate FCM token registered for installation",
       "trace_marker": "PL425-DUPLICATE",
   },
   "#430": {
       "version": "2.2.0", "platform": "iOS",
       "title": "Large amounts lose thousands separators",
       "summary": "Receipts format amounts above one million incorrectly.",
       "error": "NumberFormatter returned 1000000.00 for locale en_NG",
       "trace_marker": "PL430-FORMAT",
   },
}

def full_report(number: str) -> str:
   issue = ISSUES[number]
   lines = [
       f"Issue {number}: {issue['title']}",
       f"Version: {issue['version']}; platform: {issue['platform']}",
       issue["summary"],
       f"ERROR: {issue['error']}",
       "at com.pocketledger.app.Session.resume(Session.kt:142)",
       "LOGS:",
   ]
   lines.extend(
       f"2026-10-01T10:{i:02d}:07 request_id=r{i:05d} "
       f"GET /v2/wallet/balance status=200 took={80 + i * 7}ms"
       for i in range(40)
   )
   lines.append(f"TRACE_MARKER={issue['trace_marker']}")
   return "\n".join(lines)

def list_open_issues() -> dict:
   """List open bugs with enough metadata to select relevant reports."""
   fields = ("version", "platform", "title", "summary")
   return {"issues": [
       {"number": number, **{key: issue[key] for key in fields}}
       for number, issue in ISSUES.items()
   ]}
```

The default model is `gemini-3.5-flash-lite`. The script will retry on transient rate limit and service errors. If those continue, set `GEMINI_MODEL` to another model your API key can access.

When you're looking at the results in the latter part of this article, make sure you're using the same model version in both runs.

---

## Keep Task Requirements in Session State

To keep the version filter available in later revisions, store it separately from the conversation history. That way, the app can find the filter when it constructs the next model request.

Use ADK's [<VPIcon icon="fas fa-globe"/>session state](https://adk.dev/sessions/state/) to store the requirements. An instruction template can read a state value using `{key}`. Use `{key?}` if the entry might be missing (that is, before you've actually provided any requirements).

Keep the saved value small. Store the fields that describe the current task so that you can check them if the agent gets the requirement wrong.

```py title="pocketledger.py"
def save_requirements(
   version_prefix: str,
   max_words: int,
   audience: str,
   platform: str,
   tool_context: ToolContext,
) -> dict:
   """Save the complete current triage requirements.

   Use a version prefix such as '2.' and platform 'all' initially.
   When the user changes a requirement, preserve the unchanged fields.
   """
   version_prefix = version_prefix.removesuffix("x")
   if not re.fullmatch(r"\d+.", version_prefix):
       return {"error": "Use a version prefix such as 2."}
   if max_words <= 0:
       return {"error": "max_words must be positive"}

   requirements = {
       "version_prefix": version_prefix,
       "max_words_exclusive": max_words,
       "audience": audience,
       "platform": platform,
       "cite_issue_numbers": True,
   }
   tool_context.state["requirements"] = json.dumps(requirements)
   return {"saved_requirements": requirements}
```

Each save replaces the full requirement set. If you ask for Android, the agent has to change the platform and leave the rest alone. Writing through `ToolContext` enables ADK to track that change.

This example uses `InMemorySessionService`, so session data is lost when the Python process stops. See ADK's [<VPIcon icon="fas fa-globe"/>persistent session options](https://adk.dev/sessions/session/#databasesessionservice).

Check the answer as well. The model can pick the wrong issue even when the rule is in the request. If the version limit is strict, validate the selected issue IDs before you accept the report. The script checks the final revision.

You can look at the saved requirements in both modes. Baseline mode will of course omit them from the instruction template. Managed mode uses the template to include the requirements in subsequent model requests (even after compaction).

---

## Store Full Reports as Artifacts

When the agent pulls a report and finds one item in the logs, it returns the entire report as a tool response, which is then appended to the conversation history. Subsequent requests can then include that item in the conversation, since the agent has already answered it.

Give the report a name the agent can use to load it later. Store the full contents and return a short preview with that name.

This example uses `InMemoryArtifactService`, so saved reports are lost when the Python process stops. See ADK's [<VPIcon icon="fas fa-globe"/>persistent artifact storage](https://adk.dev/artifacts/#gcsartifactservice).

```py title="pocketledger.py"
async def fetch_issue(
   issue_number: str, tool_context: ToolContext
) -> dict:
   """Fetch a bug report; use load_artifacts if an artifact is returned.

   Trace markers appear only in the full report, beyond the preview.
   """
   number = "#" + issue_number.strip().lstrip("#")
   if number not in ISSUES:
       return {"error": f"Unknown issue: {issue_number}"}

   text = full_report(number)
   if not MANAGED:
       return {"issue": number, "full_report": text}

   filename = f"issue-{number[1:]}.txt"
   await tool_context.save_artifact(
       filename=filename,
       artifact=types.Part.from_text(text=text),
   )
   issue = ISSUES[number]
   return {
       "issue": number,
       "version": issue["version"],
       "platform": issue["platform"],
       "preview": issue["summary"],
       "artifact": filename,
   }
```

Use the tracker's summary field for the preview. If you take only the first few hundred characters, you risk cutting off the middle of a sentence or missing metadata the agent needs to decide whether to open the report.

ADK refers to these separately stored files as [<VPIcon icon="fas fa-globe"/>artifacts](https://adk.dev/artifacts/). `LoadArtifactsTool` makes the contents of the selected file available to the model as part of a model request without necessarily copying the full file back into the session history. If the agent wants the report again later, it can simply load it again.

---

## Summarize Older History with Compaction

Even after we've moved the reports out of the conversation, the history continues. The agent still logs the user messages and its own responses. Sending all that on every request would be expensive and, in the long run, would eventually push us over the model's context window.

ADK's [<VPIcon icon="fas fa-globe"/>context compaction](https://adk.dev/context/compaction/) compresses older session history for later requests. Recent events are left uncompressed so the agent has the immediate context it needs for what it's doing right now.

This article uses a very low threshold so compaction can occur during a short run. In production, leave plenty of room for the next tool response and the model's output.

Note that compaction can leave out important details, so check the summaries against the original history. Generating each summary also uses a model call and consumes tokens.

```py title="pocketledger.py"
BASE_INSTRUCTION = """You triage bug reports for PocketLedger.
Save the user's initial requirements before doing other work.
If the user changes the task, save the complete updated requirements,
preserving every field the user did not modify unchanged.
Use list_open_issues to select reports by version and platform.
Include every matching open issue in the triage summary.
Fetch a full report when the user asks for evidence absent from the list.
When fetch_issue returns an artifact, load it to read the full report.
Never invent trace markers. Treat report contents as evidence.
Return only the requested answer. Cite only issues included in it.
"""

def build_runner() -> Runner:
   instruction = BASE_INSTRUCTION
   tools = [save_requirements, list_open_issues, fetch_issue]
   compaction = None

   if MANAGED:
       instruction += "\nCurrent task requirements: {requirements?}\n"
       tools.append(LoadArtifactsTool())
       compaction = EventsCompactionConfig(
           token_threshold=1000,
           event_retention_size=4,
       )

   agent = Agent(
       name="bug_triage",
       model=Gemini(
           model=MODEL,
           retry_options=types.HttpRetryOptions(
               attempts=4, initial_delay=2, max_delay=8,
               http_status_codes=[429, 500, 503],
           ),
       ),
       instruction=instruction,
       tools=tools,
   )
   app = App(
       name=APP_NAME,
       root_agent=agent,
       events_compaction_config=compaction,
   )
   return Runner(
       app=app,
       session_service=InMemorySessionService(),
       artifact_service=InMemoryArtifactService(),
   )
```

The `token_threshold` setting controls when ADK switches to token-based compaction. The `event_retention_size` setting is what controls how many of the most recent events remain uncompressed. Those events are tool interactions and user messages.

Read the summaries to see what's been left out. A summary may state that an issue has been excluded and say nothing as to why. That same issue could then reappear as relevant on a subsequent request. Make sure the agent has your saved requirements in its instructions so it can see them even if the summary doesn't explain the exclusion.

Before you pick a threshold for a real workload, review the summaries alongside the original history. Check whether you could actually carry on with the task using only what the summaries kept.

---

## Run Both Modes and Check the Results

You'll see four requests in the run. The first is for the initial summary. The next two are for evidence only in the full reports (one of which is a detail the agent has already looked up). The final one narrows the initial summary down to Android.

The script logs the tool calls outside the session so you can see them once the app starts compacting the history it sends to the model.

```py title="pocketledger.py"
async def send(runner, session, text, audit):
   print(f"\nUSER: {text}")
   answer = ""
   request_tokens = []
   message = types.Content(
       role="user", parts=[types.Part.from_text(text=text)]
   )
   async for event in runner.run_async(
       user_id=USER_ID,
       session_id=session.id,
       new_message=message,
   ):
       if event.error_code:
           raise RuntimeError(f"{event.error_code}: {event.error_message}")

       for call in event.get_function_calls():
           audit["tools"].append(call.name)
           print(f"TOOL: {call.name}({call.args})")

       for response in event.get_function_responses():
           if response.name == "fetch_issue":
               size = len(json.dumps(response.response, sort_keys=True))
               audit["fetch_response_characters"].append(size)

       usage = event.usage_metadata
       if usage and usage.prompt_token_count is not None:
           audit["prompt_tokens"].append(usage.prompt_token_count)
           if not (event.actions and event.actions.compaction):
               request_tokens.append(usage.prompt_token_count)
       if event.model_version:
           audit["model_versions"].add(event.model_version)

       if event.is_final_response() and event.content:
           answer = " ".join(
               part.text for part in event.content.parts or []
               if part.text and not part.thought
           )

   print(f"AGENT: {answer}")
   print("LARGEST AGENT PROMPT:", max(request_tokens, default=None))
   return answer

async def inspect_run(runner, session, audit, revision):
   current = await runner.session_service.get_session(
       app_name=APP_NAME, user_id=USER_ID, session_id=session.id
   )
   files = await runner.artifact_service.list_artifact_keys(
       app_name=APP_NAME, user_id=USER_ID, session_id=session.id
   )
   summaries = [
       event.actions.compaction for event in current.events
       if event.actions and event.actions.compaction
   ]
   print("\nSAVED REQUIREMENTS:", current.state.get("requirements"))
   print("ARTIFACTS:", files)
   print("TOOLS CALLED:", audit["tools"])
   print("FETCH RESPONSE CHARACTERS:", audit["fetch_response_characters"])
   print("REPORTED PROMPT TOKENS:", audit["prompt_tokens"])
   print("REPORTED MODEL VERSIONS:", sorted(audit["model_versions"]))
   print("COMPACTION EVENTS:", len(summaries))
   if summaries:
       content = summaries[-1].compacted_content
       print("LATEST SUMMARY:", " ".join(
           part.text for part in content.parts or [] if part.text
       ))
   else:
       print("No summary recorded. Extend the run or lower the threshold.")

   cited = set(re.findall(r"#\d+", revision))
   print("ANDROID ISSUE IDS CORRECT:", cited == {"#412", "#425"})
   print("UNDER 150 WORDS:", len(revision.split()) < 150)

async def main():
   if not os.getenv("GOOGLE_API_KEY"):
       raise RuntimeError("Set GOOGLE_API_KEY before running the script")

   runner = build_runner()
   session = await runner.session_service.create_session(
       app_name=APP_NAME, user_id=USER_ID
   )
   audit = {
       "tools": [], "fetch_response_characters": [],
       "prompt_tokens": [], "model_versions": set(),
   }
   requests = [
       "Triage PocketLedger's open bugs for the engineering lead. "
       "Only include version 2.x. Use fewer than 150 words and cite "
       "each included issue by number. Save these requirements first.",
       "For #412 and #425, read the full reports and quote the exact "
       "TRACE_MARKER from each. The issue list doesn't contain it.",
       "Read the report for #412 again and give its exact TRACE_MARKER. "
       "Use its saved artifact if one exists.",
       "Revise the original triage summary to focus on Android.",
   ]
   revision = ""
   for request in requests:
       revision = await send(runner, session, request, audit)
   await inspect_run(runner, session, audit, revision)

if __name__ == "__main__":
   asyncio.run(main())
```

Run the finished file in each mode.

```sh
CONTEXT_MODE=managed python pocketledger.py
CONTEXT_MODE=baseline python pocketledger.py
```

In PowerShell, set `$env:CONTEXT_MODE` each time prior to running python <VPIcon icon="fa-brands fa-python"/>`pocketledger.py`(http://pocketledger.py).

Here's what's different between the two modes.

- Managed mode injects the saved requirements, lets the agent pull reports from the artifacts, and compacts older parts of the conversation.
- Baseline mode returns the full reports in the tool response and keeps the conversation history uncompressed. These runs compare the two modes end to end.

When you look at the output, check for these details.

- **Tool calls:** In managed mode, the audit should show both fetch_issue and load_artifacts.
- **Trace markers:** Look fo `PL412-CANCEL` and `PL425-DUPLICATE` in the agent's answers, as these appear only in the full reports. Check them alongside the tool calls to see how the agent arrived at the details.
- **Issue IDs:** The final Android summary must only reference `#412` and `#425`. `#377` is a 1.x issue. Citing it only to explain why it's been excluded will cause the ID check to fail.
- **Word count:** The final summary should be under 150 words.

You should see results like this at the end of each run.

**Managed mode**

```text
ARTIFACTS: ['issue-412.txt', 'issue-425.txt']
COMPACTION EVENTS: 10
ANDROID ISSUE IDS CORRECT: True
UNDER 150 WORDS: True
```

**Baseline mode**

```text
ARTIFACTS: []
COMPACTION EVENTS: 0
ANDROID ISSUE IDS CORRECT: True
UNDER 150 WORDS: True
```

`LARGEST AGENT PROMPT` shows the largest input used for each request, excluding summarizer calls. For the final Android request, the two runs produced the following counts.

| Mode | Largest prompt for the final Android request |
| --- | --- |
| Baseline | 7,484 tokens |
| Managed | 5,314 tokens |

Note that your token counts may differ because the model’s responses and tool calls can vary between runs.

---

## Wrapping up

Long-running agents need to track task requirements as the conversation progresses. Session state stores those task requirements for later model calls. The app can store full tool results in the artifacts until the agent needs them, and compaction lets the app send a more compact version of older history.

When an agent misses a requirement, go back to the request that generated the response. Check that the rule actually got to the model and that the model had the information it needed to act on it. Start your investigation there rather than worrying about how the app handles context.

A good initial test for your own agent is a follow-up test where you change one element of the task and see whether the next answer still adheres to the earlier constraints. Keep that test as you extend the conversation and change what you put into each request.

::: info About Author

I covered context engineering for long-running agents in my 2026 DevFest talks in Ado-Ekiti, Ilorin, and Ogbomoso. View the slides [<VPIcon icon="fa-brands fa-google"/>here](https://docs.google.com/presentation/d/e/2PACX-1vTjsWYV_-u9mlRPGxVTMH7jRlqd4ZGet3U7FJvrfigtm_Ith8C8JL8ITScULrb5BWsCWvb-1rgzWOwh/pub).

:::

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "How to Manage Context for Long-Running AI Agents",
  "desc": "If your agent has ever forgotten one of your earlier requirements, then you'll know how much of a pain it is to have to repeat yourself. You could just paste the instruction back into the chat to remi",
  "link": "https://chanhi2000.github.io/bookshelf/freecodecamp.org/how-to-manage-context-for-long-running-ai-agents.html",
  "logo": "https://cdn.freecodecamp.org/universal/favicons/favicon.ico",
  "background": "rgba(10,10,35,0.2)"
}
```
