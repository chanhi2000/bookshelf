---
lang: en-US
title: "How to Handle Errors and Retries in n8n Workflows"
description: "Article(s) > How to Handle Errors and Retries in n8n Workflows"
icon: iconfont icon-n8n
category:
  - Node.js
  - n8n
  - Article(s)
tag:
  - blog
  - freecodecamp.org
  - node
  - nodejs
  - node-js
  - n8n
head:
  - - meta:
    - property: og:title
      content: "Article(s) > How to Handle Errors and Retries in n8n Workflows"
    - property: og:description
      content: "How to Handle Errors and Retries in n8n Workflows"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/freecodecamp.org/n8n-error-handling-and-retries.html
prev: /programming/js-n8n/articles/README.md
date: 2026-12-18
isOriginal: false
author:
  - name: Vikrant Bhalodia
    url: https://freecodecamp.org/news/author/vikrantbhalodia/
cover: https://cdn.hashnode.com/uploads/covers/5e135008490269cb3022acbf/5ca3b15a-d21e-4a81-ac82-d899ba9c4ba1.png
---

# {{ $frontmatter.title }} 관련

```component VPCard
{
  "title": "n8n > Article(s)",
  "desc": "Article(s)",
  "link": "/programming/js-n8n/articles/README.md",
  "logo": "/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

[[toc]]

---

<SiteInfo
  name="How to Handle Errors and Retries in n8n Workflows"
  desc="A workflow that runs successfully during testing can behave quite differently when you schedule it to run every day. An external API might stop responding, an authentication token might expire, or a s"
  url="https://freecodecamp.org/news/n8n-error-handling-and-retries"
  logo="https://cdn.freecodecamp.org/universal/favicons/favicon.ico"
  preview="https://cdn.hashnode.com/uploads/covers/5e135008490269cb3022acbf/5ca3b15a-d21e-4a81-ac82-d899ba9c4ba1.png"/>

A workflow that runs successfully during testing can behave quite differently when you schedule it to run every day. An external API might stop responding, an authentication token might expire, or a service might reject requests because you have exceeded its rate limit.

These problems become harder to manage as you connect more applications. A workflow that retrieves customer information, processes it through an AI model, and updates a database depends on several independent services. A failure at any stage can interrupt the entire process.

n8n provides several ways to manage these situations. You can retry failed nodes, create separate error workflows, route unsuccessful requests through alternative paths, and introduce delays between retry attempts.

In this tutorial, you'll explore these techniques by building workflows that communicate with a public HTTP testing service. You'll start with a request that deliberately fails, configure automatic retries, create an error notification workflow, and build a custom retry mechanism using JavaScript and conditional nodes.

You'll also learn how to simulate recovery after temporary failures, prevent duplicate operations, handle rate limits, and investigate unsuccessful executions.

The workflow diagrams and JSON responses in this tutorial illustrate the expected behavior of the examples.

---

## Table of Contents

- [Prerequisites](#heading-prerequisites)
- [How Errors Work in n8n](#heading-how-errors-work-in-n8n)
- [How to Identify Errors That You Can Retry](#heading-how-to-identify-errors-that-you-can-retry)
- [How to Configure Retry On Fail in n8n](#heading-how-to-configure-retry-on-fail-in-n8n)
- [How to Handle Errors Without Stopping the Entire Workflow](#heading-how-to-handle-errors-without-stopping-the-entire-workflow)
- [How to Create an Error Workflow in n8n](#heading-how-to-create-an-error-workflow-in-n8n)
- [How to Handle API Rate Limits in n8n](#heading-how-to-handle-api-rate-limits-in-n8n)
- [How to Build a Custom Retry Mechanism with Exponential Backoff](#heading-how-to-build-a-custom-retry-mechanism-with-exponential-backoff)
- [How to Prevent Duplicate Operations When Retrying](#heading-how-to-prevent-duplicate-operations-when-retrying)
- [How to Investigate Workflow Failures](#heading-how-to-investigate-workflow-failures)
- [How to Test Your Error Handling Strategy](#heading-how-to-test-your-error-handling-strategy)
- [What to Check Before Running Your Workflow in Production](#heading-what-to-check-before-running-your-workflow-in-production)

::: note Prerequisites

You don't need advanced programming experience to follow this tutorial. You should be familiar with creating workflows in n8n and understand how data passes between connected nodes.

You'll need the following:

- An n8n Cloud account or a self-hosted n8n instance.
- A basic understanding of HTTP requests and response status codes.
- Familiarity with JSON objects.
- Basic JavaScript knowledge for working with Code nodes.
- Access to an email or Slack account if you want to configure failure notifications.
- Internet access to communicate with the public HTTP testing service used in the examples.

If you're new to the platform, this [**beginner's guide to automation with n8n**](/freecodecamp.org/a-beginners-guide-to-automation-with-n8n.md#) explains how to configure your environment, connect applications, and create your first workflow.

The examples use [<VPIcon icon="fas fa-globe"/>httpbin](https://httpbin.org/), an HTTP testing service that provides endpoints for generating different response status codes and inspecting requests. You don't need API credentials to use the endpoints in this tutorial.

---
:::

## How Errors Work in n8n

Every node in an n8n workflow performs a specific operation. An HTTP Request node communicates with an external service, a Code node processes data, and a database node reads or writes records.

When a node encounters an unhandled error, n8n normally stops the execution. This behavior prevents subsequent nodes from processing incomplete or invalid information.

Consider a workflow that retrieves customer details from an API before creating a record in a customer relationship management (CRM) system.

```mermaid
flowchart TD
  A[Trigger] --> B[Retrieve Customer Details]
  B --> C[Validate Customer Data]
  C --> D[Create CRM Record]
```

If the HTTP Request node fails, the remaining nodes should not create a customer record using missing information. Stopping the workflow protects the destination system from receiving invalid data.

You can reproduce this behavior with three nodes in n8n. Create a Manual Trigger node, connect it to an HTTP Request node, and add an Edit Fields node named Process Data after it.

```mermaid
flowchart LR
  A[Manual Trigger] --> B[HTTP Request]
  B --> C[Process Data]
```

Configure the HTTP Request node to send a GET request to `https://httpbin.org/status/503`. In its Settings tab, leave Retry On Fail disabled and On Error set to Stop Workflow.

In the Process Data node, create a Boolean field named `processed` and set its value to `true`.

![Illustrative UI mockup: Expected workflow layout](https://cdn.hashnode.com/uploads/covers/6b127653aa2af5b8631b30fc/d0638b2f-684b-407a-ad17-295d3cef5d43.png)

When you execute the workflow, the HTTP Request node should encounter an HTTP 503 response. The expected execution behavior is:

| Node | Expected execution status |
| --- | --- |
| Manual Trigger | Completed |
| HTTP Request | Failed |
| Process Data | Not executed |

The problem arises when the failure is temporary. A service that is unavailable for three seconds might respond successfully a few seconds later. Without a retry mechanism, you would need to investigate or restart an execution that could have recovered automatically.

---

## How to Identify Errors That You Can Retry

Before configuring retries, you need to understand why a request failed. Retrying every unsuccessful operation can increase API usage, delay workflow execution, and create duplicate records.

Most API failures fall into two broad categories: temporary failures and failures that require corrective action.

### Temporary errors

Temporary errors occur when a service cannot complete a request at that particular moment. The request itself might be valid, and repeating it after a suitable delay could produce a successful response.

Common examples include network interruptions, server overload, temporary service outages, and API rate limits.

For example, a workflow that retrieves product inventory from an external API might encounter an HTTP 503 response while the provider performs maintenance. Waiting before sending another request could allow the workflow to recover without manual intervention.

### Errors that require corrective action

Some errors indicate a problem with the request, credentials, permissions, or workflow configuration. Repeating the same request without correcting the underlying problem is unlikely to help.

For example, if an API rejects a request because a required field is missing, sending the same payload five more times will usually produce the same response.

You can use the following HTTP status codes as a starting point when deciding how to handle unsuccessful requests.

| Status code | Meaning | Suggested action |
| --- | --- | --- |
| 400 | Bad Request | Correct the request payload |
| 401 | Unauthorized | Check authentication |
| 403 | Forbidden | Review access permissions |
| 404 | Not Found | Verify the endpoint or resource |
| 408 | Request Timeout | Consider retrying |
| 429 | Too Many Requests | Wait before retrying |
| 500 | Internal Server Error | Consider a limited retry |
| 502 | Bad Gateway | Consider retrying |
| 503 | Service Unavailable | Wait and retry |
| 504 | Gateway Timeout | Consider a limited retry |

These recommendations are not universal rules. Always check the API provider's documentation, particularly when the request creates or modifies data.

An HTTP 503 response from a GET request that retrieves customer information may be safe to retry. The same response from a POST request that creates a payment requires more care because the original operation might already have completed on the server.

The [<VPIcon icon="fa-brands fa-firefox"/>HTTP response status code reference](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status) on MDN provides more information about what each response means.

---

## How to Configure Retry On Fail in n8n

The simplest way to recover from temporary failures is to use the built-in Retry On Fail setting. This option lets a node attempt its operation again before n8n marks the execution as unsuccessful.

To understand how it works, you'll create a small workflow using an HTTP Request node and a public HTTP testing service.

### Step 1: Create a test workflow

Open your n8n dashboard and create a new workflow. Name it Error Handling and Retries Demo.

Add a Manual Trigger node by selecting the manual execution trigger. Select the plus button next to the trigger, search for HTTP Request, and add the node.

Your workflow should contain the following two nodes:

```mermaid
flowchart LR
  A[Manual Trigger] --> B[HTTP Request]
```

Open the HTTP Request node and select the Parameters tab. Configure the following values:

| Parameter | Value |
| --- | --- |
| Method | GET |
| URL | [<VPIcon icon="fas fa-globe"/>httpbin.org/status/503](https://httpbin.org/status/503) |
| Authentication | None |
| Send Query Parameters | Disabled |
| Send Headers | Disabled |
| Send Body | Disabled |

Under Options, add the Response option if necessary. Keep Never Error disabled so that unsuccessful HTTP responses are treated as node errors.

![Illustrative UI mockup: HTTP Request / Parameters](https://cdn.hashnode.com/uploads/covers/6b127653aa2af5b8631b30fc/d3e4165a-c261-458e-9614-9c37649244f9.png)

Next, open the Settings tab and verify these values:

| Setting | Value |
| --- | --- |
| Retry On Fail | Disabled |
| On Error | Stop Workflow |

The endpoint is intended to return an HTTP 503 response. This gives you a way to examine how n8n behaves when a remote service is unavailable.

Return to the workflow canvas and select Execute Workflow. Once the execution finishes, open the HTTP Request node and inspect its output panel.

You should encounter an error associated with HTTP 503 if the testing service returns the expected response. The precise error message may vary depending on your n8n version and the response returned by the service.

Here's a simplified representation of the failure:

```json
{
  "statusCode": 503,
  "message": "Service Unavailable"
}
```

This JSON illustrates the HTTP failure rather than the exact internal error object produced by n8n.

You can refer to the [<VPIcon icon="iconfont icon-n8n"/>HTTP Request node documentation](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/) for additional configuration options.

### Step 2: Enable automatic retries

Open the HTTP Request node again and navigate to its Settings tab. Enable Retry On Fail and configure the maximum number of tries and the waiting period between attempts.

For this example, use the following settings:

| Setting | Value |
| --- | --- |
| Retry On Fail | Enabled |
| Max Tries | 3 |
| Wait Between Tries | 2000 ms |
| On Error | Stop Workflow |

![Illustrative UI mockup: HTTP Request / Settings](https://cdn.hashnode.com/uploads/covers/6b127653aa2af5b8631b30fc/8aedd3c7-94d2-462b-b6ec-125c5ea6dc77.png)

The waiting period is measured in milliseconds, so a value of 2000 represents two seconds.

Execute the workflow again. Instead of stopping immediately after the first unsuccessful attempt, n8n should attempt the request again according to the configured retry settings.

The expected sequence for three total attempts is:

```mermaid
flowchart TD
  A[Attempt 1: HTTP 503] -- Wait 2 seconds --> B[Attempt 2: HTTP 503]
  B -- Wait 2 seconds --> C[Attempt 3: HTTP 503]
  C --> D[Workflow fails]
```

Because the endpoint is intended to consistently return a 503 response, the execution should eventually fail. This is expected and helps demonstrate that the retry mechanism has a defined stopping point.

You can compare the expected behavior of the two configurations using the following table:

| Behavior | Retry On Fail disabled | Retry On Fail enabled |
| --- | --- | --- |
| Initial response | HTTP 503 | HTTP 503 |
| Additional attempts | None | According to Max Tries |
| Waiting period | None | Two seconds between attempts |
| Final result | Failed | Failed if the endpoint remains unavailable |

Open the Executions section of your workflow and compare the two execution durations, provided your execution settings retain these runs. The execution with retries should generally take longer because of the waiting periods and additional requests.

![Illustrative UI mockup: Executions / Expected comparison](https://cdn.hashnode.com/uploads/covers/6b127653aa2af5b8631b30fc/714e9e33-d54f-4fa5-bc74-d4f3c3eaa85f.png)

Execution duration alone does not establish the exact number of requests. If you need to verify individual attempts, use an API or mock server that records incoming requests.

You can also refer to the [<VPIcon icon="iconfont icon-n8n"/>n8n node settings documentation](https://docs.n8n.io/workflows/components/nodes/) for information about Retry On Fail and other node-level settings.

### Step 3: Understand the limitations of automatic retries

Retry On Fail works well when an operation occasionally fails because of network or service availability problems. It requires very little configuration and can prevent temporary interruptions from becoming failed executions.

The limitation is that this setting does not give you detailed control over which HTTP status codes should trigger another attempt. A fixed waiting period might also be unsuitable when an API asks you to wait longer before sending another request.

For example, suppose an API returns HTTP 429 and instructs the client to wait for 30 seconds. A fixed retry interval of two seconds may cause the workflow to repeat the request before the rate limit expires.

For those situations, you can build your own retry logic using conditional nodes and a Wait node.

---

## How to Handle Errors Without Stopping the Entire Workflow

Not every unsuccessful node needs to stop an execution. Some workflows can continue processing other records or perform an alternative action when a particular service becomes unavailable.

Imagine a workflow that collects information from three independent APIs. If one API stops responding, you might still want to process the information retrieved from the other two services.

n8n provides several options under the On Error setting:

| Option | Behavior |
| --- | --- |
| Stop Workflow | Stops execution when the node fails |
| Continue | Continues execution despite the error |
| Continue (using error output) | Routes failed operations through a separate error output |

The separate error output is particularly useful because it allows you to distinguish successful operations from unsuccessful ones.

To explore this behavior, return to the HTTP Request workflow you created earlier. Open the HTTP Request node's Settings tab and disable Retry On Fail.

Change On Error to Continue (using error output). Keep Never Error disabled for this exercise.

![Illustrative UI mockup: HTTP Request / Settings](https://cdn.hashnode.com/uploads/covers/6b127653aa2af5b8631b30fc/0cd9f3ac-8213-4493-b2a5-4ed4a8997fa1.png)

The HTTP Request node should now provide a separate output for handling unsuccessful operations.

Add two Edit Fields nodes named Process Success and Handle Failure. Connect the regular output of the HTTP Request node to Process Success and the error output to Handle Failure.

![Illustrative UI mockup: Expected workflow layout](https://cdn.hashnode.com/uploads/covers/6b127653aa2af5b8631b30fc/3c0c15a0-8f81-448c-b14e-0713dcac39ac.png)

```mermaid
flowchart TD
  A[Manual Trigger] --> B[HTTP Request]
  B -- Success --> C[Process Success]
  B -- Error --> D[Handle Failure]
```

Configure Process Success with a String field named `result` and set its value to `success`.

Configure Handle Failure with a String field named `result` and set its value to `failed`.

Enable the option to include other input fields in both Edit Fields nodes. This allows you to preserve the response or error information received from the HTTP Request node.

You can now explore both branches by changing the HTTP Request URL.

| Test URL | Expected output |
| --- | --- |
| [<VPIcon icon="fas fa-globe"/>`httpbin.org/json`](https://httpbin.org/json) | Process Success |
| [<VPIcon icon="fas fa-globe"/>`httpbin.org/status/503`](https://httpbin.org/status/503) | Handle Failure |

For the successful request, you should receive JSON data from the testing service along with the `result` field added by Process Success.

A simplified example of that output is:

```json
{
  "slideshow": {
    "title": "Sample Slide Show"
  },
  "result": "success"
}
```

For the unsuccessful request, the error branch should receive information about the failure. Handle Failure adds the `result` field to that information.

The exact error object depends on the node and the type of failure.

In a real workflow, you could replace Handle Failure with a database node that records unsuccessful operations, a notification node that alerts someone, or another HTTP Request node that communicates with a fallback service.

Be careful when using the Continue option. A workflow can appear successful even though an important operation failed, particularly if subsequent nodes do not validate their input.

A handled node error also does not necessarily cause the entire workflow to fail. If you need to mark the execution as unsuccessful after performing a recovery action, you can use a Stop And Error node.

---

## How to Create an Error Workflow in n8n

Checking execution history manually becomes difficult when you manage several scheduled workflows. A separate error workflow can notify you whenever an associated workflow encounters an unhandled failure.

Instead of configuring notification nodes inside every automation, you can maintain a shared workflow that receives failure information and sends it to a monitoring channel.

### Step 1: Add an Error Trigger node

Create a new workflow and name it Central Error Handler. Search for Error Trigger and add it as the starting node.

Unlike a Manual Trigger, the Error Trigger is designed to receive information about unsuccessful executions from other workflows.

Add an Edit Fields node after the Error Trigger, followed by a Slack or email node.

The workflow should have the following structure:

```mermaid
flowchart LR
  A[Error Trigger] --> B[Edit Fields]
  B --> C[Send Notification]
```

![Illustrative UI mockup: Expected workflow layout](https://cdn.hashnode.com/uploads/covers/6b127653aa2af5b8631b30fc/7600c1e7-4979-41f6-a822-dd4a5781a121.png)

The Error Trigger receives information about a failed execution, including details about the workflow and the error. You can use this information to identify which automation needs attention.

For example, a simplified error payload might look like this:

```json
{
  "execution": {
    "id": "10482",
    "url": "https://n8n.example.com/execution/10482",
    "lastNodeExecuted": "HTTP Request",
    "error": {
      "message": "503 Service Unavailable"
    }
  },
  "workflow": {
    "id": "25",
    "name": "Customer Data Sync"
  }
}
```

The execution object contains information about the unsuccessful run, while the workflow object identifies the automation that failed.

This is an illustrative payload based on the structure described in the [<VPIcon icon="iconfont icon-n8n"/>n8n error handling documentation](https://docs.n8n.io/flow-logic/error-handling/).

### Step 2: Prepare the error notification

Open the Edit Fields node after the Error Trigger. Select Manual Mapping and create fields that extract useful information from the incoming execution data.

Configure the following fields as Strings and enter their values in Expression mode.

| Field name | Expression |
| --- | --- |
| workflowName | `{{ $json.workflow.name }}` |
| executionId | `{{ $json.execution?.id ?? 'Unavailable' }}` |
| failedNode | `{{ $json.execution?.lastNodeExecuted ?? 'Unavailable' }}` |
| errorMessage | `{{ $json.execution?.error?.message ?? $json.trigger?.error?.message ?? 'Unknown error' }}` |
| executionUrl | `{{ $json.execution?.url ?? 'Unavailable' }}` |

The expressions access properties inside the JSON object received from the Error Trigger.

For example, `$json.workflow.name` retrieves the name of the failed workflow.

The optional chaining operator, `?.`, allows you to access nested properties without immediately throwing an error if an intermediate property is missing. The nullish coalescing operator, `??`, provides a fallback value when the preceding expression returns null or undefined.

These operators are useful because an error occurring inside a trigger node might produce a different payload from an error occurring after the workflow starts executing.

Using the illustrative error payload from the previous step, the Edit Fields node would produce an object similar to this:

```json
{
  "workflowName": "Customer Data Sync",
  "executionId": "10482",
  "failedNode": "HTTP Request",
  "errorMessage": "503 Service Unavailable",
  "executionUrl": "https://n8n.example.com/execution/10482"
}
```

![Illustrative UI mockup: Edit Fields / Parameters](https://cdn.hashnode.com/uploads/covers/6b127653aa2af5b8631b30fc/3194005b-1a89-4a61-8d6e-3dae2c382cfc.png)

You now have a smaller object containing the information needed to prepare a notification.

### Step 3: Send a notification

Connect a Slack node to the Edit Fields node. Configure your Slack credentials, select the message-sending operation, and choose a channel where you want to receive failure notifications.

For testing, use a private channel rather than a shared production monitoring channel.

Switch the message field to Expression mode and enter the following expression:

```js
{{ [
  'n8n Workflow Failure',
  'Workflow: ' + $json.workflowName,
  'Execution ID: ' + $json.executionId,
  'Failed Node: ' + $json.failedNode,
  'Error: ' + $json.errorMessage,
  'Execution URL: ' + $json.executionUrl
].join('\n') }}
```

This expression creates an array containing the different parts of the notification. The `join()` method combines those values into a single string, using a newline between each entry.

![Illustrative UI mockup: Slack / Parameters](https://cdn.hashnode.com/uploads/covers/6b127653aa2af5b8631b30fc/0fd22415-d116-47f6-bd91-cf21699c5eff.png)

Based on the example input, the expected message would look like this:

```plaintext
n8n Workflow Failure
Workflow: Customer Data Sync
Execution ID: 10482
Failed Node: HTTP Request
Error: 503 Service Unavailable
Execution URL: https://n8n.example.com/execution/10482
```

If you prefer email notifications, you can use an email node instead and place the same information in the message body.

Include enough information to investigate the problem without opening every workflow individually. Avoid sending authentication tokens, personal customer information, or complete API responses to shared notification channels. Review and sanitize error messages if they may contain sensitive information.

### Step 4: Connect the error workflow

Save your error handler and create another workflow named Scheduled Failure Demo.

Add a Schedule Trigger node followed by an HTTP Request node.

Configure the Schedule Trigger to execute every minute temporarily. Configure the HTTP Request node to send a GET request to `https://httpbin.org/status/503`.

Keep Retry On Fail disabled and On Error set to Stop Workflow.

![Illustrative UI mockup: Schedule Trigger / Parameters](https://cdn.hashnode.com/uploads/covers/6b127653aa2af5b8631b30fc/39247670-1993-4b9b-af4c-c86b21ccfa90.png)

Open the workflow's options menu, navigate to Settings, and locate the Error Workflow setting. Select Central Error Handler from the available workflows and save your changes.

![Illustrative UI mockup: Workflow Settings / Settings](https://cdn.hashnode.com/uploads/covers/6b127653aa2af5b8631b30fc/53b12f00-dfd8-42f4-a280-b1680bcc1f41.png)

The relationship between the two workflows should look like this:

```text
Scheduled Failure Demo
    |
    +-- Schedule Trigger
    |
    +-- HTTP Request
             |
             | Unhandled failure
             v
       Central Error Handler
             |
             +-- Error Trigger
             |
             +-- Edit Fields
             |
             +-- Slack
```

Activate or publish Scheduled Failure Demo, depending on your n8n version, and allow an automatic execution to take place.

Remember that the Error Trigger is intended for automatic execution failures rather than ordinary manual test failures.

When the scheduled HTTP Request fails, the associated error workflow should receive the execution details and send the configured notification.

![Illustrative UI mockup: Slack notification / Expected message](https://cdn.hashnode.com/uploads/covers/6b127653aa2af5b8631b30fc/fd279546-ee06-433f-960d-705c1d7e5988.png)

After checking the notification, deactivate the scheduled test workflow to prevent it from repeatedly generating errors.

You can associate multiple workflows with the same Central Error Handler. This allows you to maintain one notification configuration instead of adding separate notification nodes to every automation.

---

## How to Handle API Rate Limits in n8n

APIs often restrict the number of requests a client can send within a particular period. If your workflow processes hundreds of records and sends a separate request for each one, you can reach that limit surprisingly quickly.

When a server returns HTTP 429, immediately repeating the request might make the problem worse. The service may continue rejecting requests until the current rate limit window expires.

### Process records in smaller batches

You can use the Loop Over Items node to process smaller groups of records rather than sending all requests without a controlled interval.

For example, suppose your workflow receives 100 customer records. Instead of processing every record immediately, you can configure a batch size of 10 and introduce a Wait node between groups.

To explore this behavior without sending a large number of requests to a public testing service, create a smaller example containing 10 customer records.

Create a new workflow with a Manual Trigger and a Code node. Configure the Code node to Run Once for All Items and enter the following JavaScript:

```js
return Array.from(
  { length: 10 },
  (_, index) => ({
    json: {
      customerId: index + 1
    }
  })
);
```

The `Array.from()` method creates an array containing 10 elements. The mapping function assigns a customer identifier to each element, starting at 1 and ending at 10. The first three items would contain the following JSON data:

```json
[{
  "customerId": 1
}, {
  "customerId": 2
}, {
  "customerId": 3
}]
```

Connect the Code node to a Loop Over Items node and configure Batch Size to 2.

![Illustrative UI mockup: Loop Over Items / Parameters](https://cdn.hashnode.com/uploads/covers/6b127653aa2af5b8631b30fc/c0b9ac78-c421-4086-aab6-737b0ca7d5bb.png)

Connect its loop output to an HTTP Request node with the following parameters:

| Parameter | Value |
| --- | --- |
| Method | GET |
| URL | [<VPIcon icon="fas fa-globe"/>`httpbin.org/get`](https://httpbin.org/get) |
| Authentication | None |
| Send Query Parameters | Enabled |
| Parameter name | customerId |
| Parameter value | `{{ $json.customerId }}` |

The `/get` endpoint returns information about the incoming request, including the query parameters. This lets you inspect which customer identifier was sent during each request.

Next, add a Wait node after the HTTP Request node.

Configure the following values:

| Parameter | Value |
| --- | --- |
| Resume | After Time Interval |
| Wait Amount | 2 |
| Wait Unit | Seconds |

![Illustrative UI mockup: Wait / Parameters](https://cdn.hashnode.com/uploads/covers/6b127653aa2af5b8631b30fc/d8a74511-d658-45ce-b4ed-b1b2576d6bab.png)

Connect the Wait node back to Loop Over Items. Connect the done output of Loop Over Items to a No Operation node or another node that processes the completed results.

Your workflow should have the following structure:

```text
Manual Trigger
      |
      v
  Code Node
      |
      v
Loop Over Items ---- Done ----> Complete
      |
      | Loop
      v
 HTTP Request
      |
      v
     Wait
      |
      +---- Back to Loop Over Items
```

![Illustrative UI mockup: Expected workflow layout](https://cdn.hashnode.com/uploads/covers/6b127653aa2af5b8631b30fc/ab20a5c0-8c14-4f51-b0c8-81fcf280c262.png)

With 10 input records and a batch size of 2, the expected processing sequence is:

| Batch | Customer IDs |
| --- | --- |
| 1 | 1, 2 |
| 2 | 3, 4 |
| 3 | 5, 6 |
| 4 | 7, 8 |
| 5 | 9, 10 |

The Wait node introduces a two-second delay after each batch in this configuration, including the final batch before the loop completes.

The waiting period should depend on the API provider's documented request limits. A batch size of two is only an example, and batching alone does not guarantee that you will stay within a provider's quota.

The HTTP Request node also provides its own batching options. Under Options, select Batching and configure Items per Batch and Batch Interval if you only need to control HTTP request groups.

A separate Loop Over Items node is useful when each group requires additional processing beyond the HTTP request itself.

You can read more about both approaches in the [<VPIcon icon="iconfont icon-n8n"/>n8n rate limit handling documentation](https://docs.n8n.io/integrations/builtin/rate-limits/).

### Respect the Retry-After response header

Some APIs include a Retry-After header when they return a 429 or 503 response. This header tells the client how long it should wait before making another request.

For example, a server might return the following response:

```http
HTTP/1.1 429 Too Many Requests
Retry-After: 30
Content-Type: application/json
```

In this case, the server is asking the client to wait for 30 seconds. Retrying after two seconds would ignore the server's instructions and could produce another unsuccessful response.

The Retry-After header can also contain an HTTP date.

```http
Retry-After: Wed, 09 Dec 2026 12:00:00 GMT
```

Instead of specifying a number of seconds, this format identifies the time after which the client can attempt another request.

If the current time were 11:59:30 GMT on the same date, the remaining waiting period would be 30 seconds.

You can read more about both formats in the [<VPIcon icon="fa-brands fa-firefox"/>MDN Retry-After documentation](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Retry-After).

In the next section, you'll use JavaScript to handle both formats and calculate an appropriate waiting period.

---

## How to Build a Custom Retry Mechanism with Exponential Backoff

A fixed retry interval works for many simple workflows. But when a remote service experiences sustained problems, increasing the waiting period between attempts can reduce unnecessary requests.

This technique is called exponential backoff. You start with a short delay and increase it after each unsuccessful attempt, usually up to a predefined maximum.

For example, you might wait two seconds after the first failure, four seconds after the second, and eight seconds after the third.

| Retry | Base waiting period |
| --- | --- |
| First retry | 2 seconds |
| Second retry | 4 seconds |
| Third retry | 8 seconds |
| Fourth retry | 16 seconds |

This pattern gives the external service more time to recover. It also prevents your workflow from repeatedly sending requests at short intervals during an outage.

In this example, you'll build a workflow that permits four retries after the initial request. It will inspect HTTP status codes, calculate a waiting period, respect the Retry-After header, and decide whether to process the response or stop the execution.

### Step 1: Configure the request and retry state

Create a new workflow named Custom HTTP Retry Demo.

Start with a Manual Trigger and an Edit Fields node named Initialize Retry.

Open Initialize Retry, select Manual Mapping, and add the following field:

| Field | Type | Value |
| --- | --- | --- |
| retryCount | Number | 0 |

This field tracks how many retries have already occurred. The initial request starts with a retry count of zero.

![Illustrative UI mockup: Initialize Retry / Parameters](https://cdn.hashnode.com/uploads/covers/6b127653aa2af5b8631b30fc/a1c348ff-243a-4d91-ba80-1a07200f9a5c.png)

Connect Initialize Retry to another Edit Fields node named Retry State.

Configure the following field:

| Field | Type | Value |
| --- | --- | --- |
| retryCount | Number | `{{ $json.retryCount }}` |

Enter the value in Expression mode. Enable the option to include other input fields if your workflow needs to preserve additional request information.

![Illustrative UI mockup: Retry State / Parameters](https://cdn.hashnode.com/uploads/covers/6b127653aa2af5b8631b30fc/a168596d-7850-4acd-b990-1c16ea927530.png)

The Retry State node will receive the updated counter whenever the workflow loops back.

Next, add an HTTP Request node and configure these parameters:

| Parameter | Value |
| --- | --- |
| Method | GET |
| URL | [<VPIcon icon="fas fa-globe"/>`httpbin.org/status/503`](https://httpbin.org/status/503) |
| Authentication | None |

Under Options, add the Response option and configure the following values:

| Response option | Value |
| --- | --- |
| Include Response Headers and Status | Enabled |
| Never Error | Enabled |
| Response Format | Autodetect |

Including the response headers and status allows subsequent nodes to inspect more than the response body.

Never Error allows unsuccessful HTTP status responses to reach the next node instead of immediately stopping the workflow.

Disable Retry On Fail in the HTTP Request Settings tab. Otherwise, the built-in retry mechanism and your custom retry loop could both repeat the same request.

![Illustrative UI mockup: HTTP Request / Parameters / Response](https://cdn.hashnode.com/uploads/covers/6b127653aa2af5b8631b30fc/8072750d-9266-482a-9f1b-2963a90f5c08.png)

At this stage, your workflow should contain the following nodes:

```mermaid
flowchart TD
  A[Manual Trigger] --> B[Initialize Retry]
  B --> C[Retry State]
  C --> D[HTTP Request]
```

When the HTTP Request node receives an HTTP response, the expected output structure includes the response body, headers, and status code.

A simplified example is:

```json
{
  "body": "",
  "headers": {
    "content-type": "text/html"
  },
  "statusCode": 503
}
```

Unlike the earlier workflow, an HTTP 503 response can now be examined by subsequent nodes because Never Error is enabled.

### Step 2: Calculate the retry decision

Add a Code node named Evaluate Response after the HTTP Request node. Configure it to Run Once for Each Item.

This node has three responsibilities. It determines whether the request succeeded, checks whether another attempt is permitted, and calculates how long the workflow should wait before retrying.

Use the following JavaScript example:

```js :collapsed-lines
const statusCode = Number($json.statusCode);
const retryCount = Number(
  $('Retry State').item.json.retryCount
);
if (
  !Number.isInteger(statusCode) ||
  statusCode < 100 ||
  statusCode > 599
) {
  throw new Error('Invalid HTTP status code');
}
if (
  !Number.isInteger(retryCount) ||
  retryCount < 0
) {
  throw new Error('Invalid retry counter');
}
const maxRetries = 4;
const baseDelay = 2;
const maxDelay = 60;
const retryableStatuses = [
  408, 429, 500, 502, 503, 504
];
const success =
  statusCode >= 200 && statusCode < 300;
const shouldRetry =
  retryableStatuses.includes(statusCode) &&
  retryCount < maxRetries;
const backoffDelay = Math.min(
  baseDelay * Math.pow(2, retryCount),
  maxDelay
);
const jitter = Math.floor(
  Math.random() * 3
);
const retryAfter =
  $json.headers?.['retry-after'];
let serverDelay = 0;
if (retryAfter !== undefined) {
  const value = String(retryAfter).trim();
  if (/^\d+$/.test(value)) {
    const seconds = Number(value);
    if (Number.isFinite(seconds)) {
      serverDelay = seconds;
    }
  } else {
    const retryDate = Date.parse(value);
    if (Number.isFinite(retryDate)) {
      serverDelay = Math.max(
        0,
        (retryDate - Date.now()) / 1000
      );
    }
  }
}
const delaySeconds = shouldRetry
  ? Math.ceil(
      Math.max(
        Math.min(
          backoffDelay + jitter,
          maxDelay
        ),
        serverDelay
      )
    )
  : 0;
return {
  json: {
    ...$json,
    success,
    shouldRetry,
    retryCount,
    delaySeconds
  }
};
```

#### How the exponential backoff code works

![Illustrative UI mockup: Evaluate Response / Parameters](https://cdn.hashnode.com/uploads/covers/6b127653aa2af5b8631b30fc/5146fe8f-b019-4f79-93d7-dac9d608328d.png)

There are several operations happening inside this Code node. Let's break them into smaller parts and examine how each one contributes to the retry decision.

**Read the HTTP status code and retry counter**

The first part retrieves the HTTP status code from the current input and the retry counter from the earlier Retry State node.

```js
const statusCode = Number($json.statusCode);
const retryCount = Number(
  $('Retry State').item.json.retryCount
);
```

The `Number()` function converts the supplied values into numbers. This allows the code to perform numeric comparisons and calculations.

The expression `$json.statusCode` accesses the response status returned by the HTTP Request node.

The expression `$('Retry State').item.json.retryCount` retrieves the counter from the linked item produced by the Retry State node.

This distinction matters because the HTTP Request node returns response data that may not contain the original retry counter. Retrieving the value from the earlier node allows the Code node to use the response information and the associated retry state together.

The workflow in this example processes one request item at a time. If you adapt it to process multiple items, make sure each response remains associated with its corresponding retry state.

The validation conditions check that the status code and retry counter contain appropriate integer values. If either value is invalid, the Code node throws an error instead of calculating a retry decision using missing or incorrect information.

**Define the retry policy**

The next part establishes the maximum retry count and the waiting period configuration.

```js
const maxRetries = 4;
const baseDelay = 2;
const maxDelay = 60;
const retryableStatuses = [
  408, 429, 500, 502, 503, 504
];
```

The `maxRetries` variable permits four additional attempts after the initial request. The `baseDelay` variable establishes the initial waiting period, while `maxDelay` limits the local backoff calculation.

All waiting periods are expressed in seconds.

The `retryableStatuses` array identifies the HTTP responses that qualify for another attempt in this example.

The relationship between the request attempt and the retry counter is:

| Request attempt | retryCount |
| --- | --- |
| Initial request | 0 |
| First retry | 1 |
| Second retry | 2 |
| Third retry | 3 |
| Fourth retry | 4 |

The workflow can therefore send a maximum of five requests, including the initial request.

**Determine whether the request succeeded**

The following condition checks whether the HTTP response belongs to the successful 2xx status code range.

```js
const success =
  statusCode >= 200 && statusCode < 300;
```

The `&&` operator requires both comparisons to be true.

For example, if `statusCode` is 200, the first comparison evaluates to true because 200 is greater than or equal to 200. The second comparison also evaluates to true because 200 is less than 300. The resulting value of `success` is true.

If the status code is 503, the second comparison evaluates to false, so `success` becomes false.

The workflow will use this Boolean value in an If node to decide whether it should process the response.

**Determine whether another attempt is permitted**

The next condition checks the HTTP status and the retry counter together.

```js
const shouldRetry =
  retryableStatuses.includes(statusCode) &&
  retryCount < maxRetries;
```

The `includes()` method checks whether the current status code exists inside the `retryableStatuses` array.

For example:

```js
retryableStatuses.includes(503);
// true
retryableStatuses.includes(400);
// false
```

A 503 response qualifies for another attempt, while a 400 response does not.

The second condition checks whether the retry counter remains below the configured maximum.

You can use the following examples to understand how the two decision fields work together:

| HTTP status | Retry count | success | shouldRetry |
| --- | --- | --- | --- |
| 200 | 0 | true | false |
| 400 | 0 | false | false |
| 401 | 0 | false | false |
| 429 | 1 | false | true |
| 503 | 2 | false | true |
| 503 | 4 | false | false |

Notice that an HTTP 503 response does not always produce `shouldRetry: true`. Once the retry counter reaches four, the workflow must stop retrying even if the response belongs to the retryable status list.

**Calculate the exponential backoff delay**

The following expression calculates the waiting period using the retry counter:

```js
const backoffDelay = Math.min(
  baseDelay * Math.pow(2, retryCount),
  maxDelay
);
```

The `Math.pow()` function raises a number to a specified power. Here, the number two is raised to the value of `retryCount`.

When the retry counter is zero, the calculation is:

```js
2 * Math.pow(2, 0);
// 2
```

When the retry counter is one, the calculation becomes:

```js
2 * Math.pow(2, 1);
// 4
```

The waiting period doubles as the retry counter increases.

| Retry count | Calculation | Base delay |
| --- | --- | --- |
| 0 | 2 × 1 | 2 seconds |
| 1 | 2 × 2 | 4 seconds |
| 2 | 2 × 4 | 8 seconds |
| 3 | 2 × 8 | 16 seconds |

The `Math.min()` function selects the smaller of the calculated delay and `maxDelay`.

For example, if you later increase the permitted retry count and the exponential calculation produces 128 seconds, the local backoff delay would be limited to 60 seconds.

With the current four-retry configuration, the total base waiting time is 30 seconds. This does not include random jitter, server-requested delays, or the time required to complete each HTTP request.

**Add randomness using jitter**

If several workflows encounter an outage at the same time, they might all calculate identical waiting periods and send their next requests simultaneously.

To reduce this possibility, the code adds a small random value called jitter.

```js
const jitter = Math.floor(
  Math.random() * 3
);
```

The `Math.random()` function generates a number greater than or equal to zero and less than one.

Multiplying that value by three produces a number between zero and three, excluding three itself. The `Math.floor()` function rounds the result down to a whole number.

The possible jitter values are therefore zero, one, and two seconds.

For a base waiting period of four seconds, the local delay could be four, five, or six seconds.

This is a simple jitter strategy for demonstrating the concept. Systems with many concurrent requests may require a wider range of randomized delays.

**Read the Retry-After response header**

The next part checks whether the API has specified its own waiting period.

```js
const retryAfter =
  $json.headers?.['retry-after'];
let serverDelay = 0;
```

The optional chaining operator allows the code to access the header without throwing an error if the headers object is missing.

The example assumes the HTTP Request node exposes the response header names in lowercase. Check the actual response object when adapting this workflow to another environment.

The `serverDelay` variable starts at zero because not every unsuccessful HTTP response includes a Retry-After header.

Consider the following illustrative input:

```json
{
  "statusCode": 429,
  "headers": {
    "retry-after": "30"
  }
}
```

In this case, `retryAfter` contains the string `"30"`.

The next condition determines whether the header contains a numeric waiting period.

```js
const value = String(retryAfter).trim();
if (/^\d+$/.test(value)) {
  const seconds = Number(value);
  if (Number.isFinite(seconds)) {
    serverDelay = seconds;
  }
}
```

The `String()` function converts the header value into a string, while `trim()` removes surrounding whitespace.

The regular expression `/^\d+$/` checks whether the string contains only digits. If the condition is true, the code converts the value into a number.

For the example header, `serverDelay` becomes 30. The `Number.isFinite()` check prevents a non-finite numeric value from being used as a waiting period.

**Handle Retry-After values containing an HTTP date**

If the header does not contain a numeric waiting period, the code attempts to interpret it as a date.

```js
const retryDate = Date.parse(value);
if (Number.isFinite(retryDate)) {
  serverDelay = Math.max(
    0,
    (retryDate - Date.now()) / 1000
  );
}
```

The `Date.parse()` function converts a valid date string into a timestamp measured in milliseconds.

The `Date.now()` function returns the current timestamp, also measured in milliseconds.

Subtracting the current timestamp from the retry timestamp gives the remaining waiting time. Dividing that difference by 1000 converts it into seconds.

For example, if the retry timestamp is 30,000 milliseconds ahead of the current timestamp, the calculation produces 30 seconds.

The `Math.max()` function prevents an expired date from producing a negative waiting period.

If the date cannot be parsed, `serverDelay` remains zero, and the workflow uses its local backoff calculation.

**Combine the local delay and server-requested delay**

The following expression determines the final waiting period:

```js
const delaySeconds = shouldRetry
  ? Math.ceil(
      Math.max(
        Math.min(
          backoffDelay + jitter,
          maxDelay
        ),
        serverDelay
      )
    )
  : 0;
```

The conditional operator checks whether `shouldRetry` is true. If another attempt is not permitted, the expression returns zero.

If another attempt is permitted, the code calculates the local delay by adding jitter to the exponential backoff. The local delay is capped at `maxDelay`.

The outer `Math.max()` function compares the local delay with the server-requested delay and selects the larger value.

Finally, `Math.ceil()` rounds the waiting period upward to a whole number of seconds.

For example, suppose the local waiting period is three seconds, but the server returns a Retry-After header requesting 30 seconds. The final waiting period becomes 30 seconds.

| Local delay | Server delay | shouldRetry | Final delay |
| --- | --- | --- | --- |
| 3 seconds | 0 seconds | true | 3 seconds |
| 5 seconds | 30 seconds | true | 30 seconds |
| 10 seconds | 5 seconds | true | 10 seconds |
| 60 seconds | 120 seconds | true | 120 seconds |
| 8 seconds | 30 seconds | false | 0 seconds |

The server-requested waiting period can exceed the local 60-second limit.

In a production workflow, you should define an overall execution deadline and decide how to handle unusually long server-requested delays. If a server asks you to wait longer than your execution deadline permits, consider deferring the operation rather than retrying earlier than requested.

**Return the retry decision to the workflow**

The final part of the Code node returns the HTTP response and the newly calculated decision fields.

```js
return {
  json: {
    ...$json,
    success,
    shouldRetry,
    retryCount,
    delaySeconds
  }
};
```

The spread operator, `...$json`, copies the properties from the original HTTP response into the returned object.

The remaining properties provide the information needed by the If and Wait nodes.

Let's examine three illustrative outputs to understand how these values control the workflow.

**Example 1: A temporary failure with a Retry-After header**

Suppose the API returns HTTP 503 during the initial request and asks the client to wait for 30 seconds.

The Code node would produce an object similar to this:

```json
{
  "body": "",
  "headers": {
    "retry-after": "30"
  },
  "statusCode": 503,
  "success": false,
  "shouldRetry": true,
  "retryCount": 0,
  "delaySeconds": 30
}
```

The response is unsuccessful, but the status code qualifies for another attempt and the retry counter is below the maximum.

The workflow should wait for 30 seconds before repeating the request.

**Example 2: A successful response after two retries**

Suppose the API returns HTTP 200 after two previous unsuccessful requests.

An illustrative output is:

```json
{
  "body": {
    "customerId": 101,
    "status": "active"
  },
  "headers": {},
  "statusCode": 200,
  "success": true,
  "shouldRetry": false,
  "retryCount": 2,
  "delaySeconds": 0
}
```

Because `success` is true, the workflow should process the response without waiting or sending another request.

The response body in this example represents hypothetical customer data. The actual response depends on the API you call.

**Example 3: The maximum retry count has been reached**

Suppose the API continues returning HTTP 503 after four retries.

The expected decision fields are:

```json
{
  "body": "",
  "headers": {},
  "statusCode": 503,
  "success": false,
  "shouldRetry": false,
  "retryCount": 4,
  "delaySeconds": 0
}
```

Although HTTP 503 belongs to the retryable status list, the workflow has exhausted its permitted retries.

The workflow should now stop and report the failure.

These examples show why the Code node returns separate `success` and `shouldRetry` fields. An unsuccessful request does not necessarily qualify for another attempt.

### Step 3: Route successful and unsuccessful responses

Add an If node after Evaluate Response and name it Request Successful.

Configure the condition using the following values:

| Parameter | Value |
| --- | --- |
| Value | `{{ $json.success }}` |
| Data type | Boolean |
| Condition | Is true |

![Illustrative UI mockup: Request Successful / Parameters](https://cdn.hashnode.com/uploads/covers/6b127653aa2af5b8631b30fc/66867d5c-435f-49c4-be88-82a2426dba32.png)

Connect the true output to an Edit Fields node named Process Data.

Create a Boolean field named `processed` and set its value to `true`. Preserve the other input fields so that the successful API response remains available.

In a real workflow, you could replace this node with a database operation, a CRM update, or another action that uses the response data.

Connect the false output of Request Successful to a second If node named Should Retry.

Configure the second If node using these values:

| Parameter | Value |
| --- | --- |
| Value | `{{ $json.shouldRetry }}` |
| Data type | Boolean |
| Condition | Is true |

![Illustrative UI mockup: Should Retry / Parameters](https://cdn.hashnode.com/uploads/covers/6b127653aa2af5b8631b30fc/6d289242-add1-4bda-8646-3974b1bd7121.png)

The two If nodes separate successful responses, temporary failures, and failures that should stop the execution.

```text
Evaluate Response
        |
        v
Request Successful
        |
        +-- True --> Process Data
        |
        +-- False --> Should Retry
                           |
                           +-- True --> Wait
                           |
                           +-- False --> Stop And Error
```

The first If node handles successful responses. The second If node only receives unsuccessful responses and decides whether another attempt is permitted.

### Step 4: Add the waiting period and update the counter

Connect the true output of Should Retry to a Wait node.

Configure the following values:

| Parameter | Value |
| --- | --- |
| Resume | After Time Interval |
| Wait Amount | `{{ $json.delaySeconds }}` |
| Wait Unit | Seconds |

Enter the Wait Amount in Expression mode.

The Wait node now uses the delay calculated by Evaluate Response rather than a fixed waiting period.

For example, if Evaluate Response returns `delaySeconds: 30`, the workflow should wait for 30 seconds before continuing.

![Illustrative UI mockup: Wait / Parameters](https://cdn.hashnode.com/uploads/covers/6b127653aa2af5b8631b30fc/5c3d49b1-eb1e-4342-8506-95fdc07076bf.png)

After the Wait node, add an Edit Fields node named Increment Retry Count.

Create the following field:

| Field | Type | Value |
| --- | --- | --- |
| retryCount | Number | `{{ $json.retryCount + 1 }}` |

The expression increases the current retry counter by one.

For example, an incoming retry counter of zero becomes one after the expression is evaluated.

![Illustrative UI mockup: Increment Retry Count / Parameters](https://cdn.hashnode.com/uploads/covers/6b127653aa2af5b8631b30fc/23fbf8a8-af07-47ad-87c6-2621a1ba718f.png)

Connect Increment Retry Count back to Retry State. Each pass through the loop will carry the updated counter into the next request.

Connect the false output of Should Retry to a Stop And Error node.

Select the error message option and enter the following expression:

```js
{{ 'HTTP request failed with status '
  + $json.statusCode
  + ' after '
  + ($json.retryCount + 1)
  + ' attempt(s).' }}
```

If the workflow receives HTTP 503 after four retries, the expected error message is:

```text
HTTP request failed with status 503 after 5 attempt(s).
```

The expression adds one to the retry counter because the initial request is not counted as a retry.

![Illustrative UI mockup: Stop And Error / Parameters](https://cdn.hashnode.com/uploads/covers/6b127653aa2af5b8631b30fc/9032c465-5357-4bee-b9ac-aa2e1f8311b5.png)

The complete HTTP response retry workflow should follow this structure:

```text
Manual Trigger
      |
      v
Initialize Retry
      |
      v
  Retry State <----------------------+
      |                              |
      v                              |
 HTTP Request                        |
      |                              |
      v                              |
Evaluate Response                    |
      |                              |
      v                              |
Request Successful                   |
      |                              |
      +-- True --> Process Data      |
      |                              |
      +-- False --> Should Retry     |
                         |           |
                         +-- True    |
                         |     |     |
                         |     v     |
                         |    Wait   |
                         |     |     |
                         |     v     |
                         | Increment |
                         | Retry Count
                         |     |     |
                         |     +-----+
                         |
                         +-- False
                               |
                               v
                        Stop And Error
```

![Illustrative UI mockup: Expected workflow layout](https://cdn.hashnode.com/uploads/covers/6b127653aa2af5b8631b30fc/47cf6403-3795-40e8-8713-1381a106eee2.png)

The workflow now has a defined recovery path and a stopping condition.

This example handles HTTP responses that contain status codes. Network failures, DNS errors, and connection timeouts can occur before a response arrives.

To handle those situations separately, open the HTTP Request node's Settings tab and change On Error to Continue (using error output).

Keep the regular output connected to Evaluate Response. Connect the separate error output to another Stop And Error node named Transport Failure.

You can configure this node with an error message indicating that the request failed before a usable HTTP response was received.

![Illustrative UI mockup: Expected workflow layout](https://cdn.hashnode.com/uploads/covers/6b127653aa2af5b8631b30fc/8e3a37d9-e5bd-42ef-94a4-b5f946ac3795.png)

This separate branch reports transport failures rather than automatically retrying them. A more advanced workflow could classify and retry selected transport errors using its own bounded retry policy.

For more examples of JavaScript-based exception management, you can refer to [the JavaScript Error Handling Handbook](https://freecodecamp.org/news/the-javascript-error-handling-handbook).

### Step 5: Simulate successful recovery after temporary failures

The HTTP 503 endpoint used so far demonstrates what happens when an API remains unavailable. It does not demonstrate what happens when a service becomes available again after a temporary interruption.

You can simulate that situation without creating a separate mock API server.

Open the HTTP Request node in the custom retry workflow. Change the URL field to Expression mode and replace the fixed URL with the following expression:

```js
{{ $json.retryCount < 2
  ? 'https://httpbin.org/status/503'
  : 'https://httpbin.org/json' }}
```

![Illustrative UI mockup: HTTP Request / Parameters](https://cdn.hashnode.com/uploads/covers/6b127653aa2af5b8631b30fc/3bdd6943-7a5c-4d3b-8d67-5607af7306af.png)

This expression uses the retry counter to select one of two testing endpoints.

When `retryCount` is zero or one, the workflow sends a request to the HTTP 503 endpoint. When `retryCount` reaches two, it sends a request to the JSON endpoint instead.

The expected request sequence is:

| Attempt | Retry count | Expected HTTP status | Expected action |
| --- | --- | --- | --- |
| 1 | 0 | 503 | Wait and retry |
| 2 | 1 | 503 | Wait and retry |
| 3 | 2 | 200 | Process Data |

During the first unsuccessful request, the base waiting period is two seconds. With the additional jitter, the local delay can range from two to four seconds.

During the second unsuccessful request, the base waiting period increases to four seconds. With jitter, the local delay can range from four to six seconds.

On the third request, the workflow calls the successful JSON endpoint.

```text
Request 1
HTTP 503
    |
    | Wait 2-4 seconds
    v
Request 2
HTTP 503
    |
    | Wait 4-6 seconds
    v
Request 3
HTTP 200
    |
    v
Process Data
```

Assuming the endpoints return their expected responses and do not supply a longer Retry-After instruction, the total waiting period should range from six to ten seconds, excluding request execution time.

This is a controlled client-side simulation of recovery. The remote server is not changing its availability in response to previous requests. Instead, the workflow selects different endpoints to exercise the failure and success branches.

After executing the workflow, inspect the Evaluate Response and Process Data nodes. The expected final decision fields are:

```json
{
  "statusCode": 200,
  "success": true,
  "shouldRetry": false,
  "retryCount": 2,
  "delaySeconds": 0,
  "processed": true
}
```

The actual output should also contain the response fields preserved by the Code and Edit Fields nodes.

![Illustrative UI mockup: Process Data / Expected output](https://cdn.hashnode.com/uploads/covers/6b127653aa2af5b8631b30fc/ed729c7c-9f01-4e28-9759-51a9c990a697.png)

You can then change the HTTP Request URL back to `https://httpbin.org/status/503` and execute the workflow again to explore retry exhaustion.

In that case, the expected behavior is five total request attempts, four waiting periods, and a final Stop And Error execution.

Comparing these two scenarios helps you understand how the same retry mechanism handles both temporary recovery and sustained service failure.

---

## How to Prevent Duplicate Operations When Retrying

Retries introduce another problem when your workflow performs operations that modify external systems. A request might complete successfully on the server even though your workflow never receives the response.

Consider a workflow that creates a new customer record through a POST request. The server creates the record, but a network interruption prevents n8n from receiving the confirmation.

From the workflow's perspective, the operation appears unsuccessful. If the workflow retries the same request, the server might create a second customer record.

This is where idempotency becomes useful. An idempotent operation produces the same intended effect when you repeat it, rather than creating additional unintended changes.

### Use idempotency keys

Some APIs support idempotency keys that allow clients to repeat requests without performing the same operation multiple times. You can generate a stable identifier for each business operation and include it in the request headers.

For example, an API might accept the following header:

```http
Idempotency-Key: customer-create-10482
```

To configure this header in n8n, open the HTTP Request node responsible for creating the customer record and enable Send Headers.

Add a header with the following values:

| Parameter | Value |
| --- | --- |
| Name | Idempotency-Key |
| Value | `{{ $json.operationId }}` |

The expression assumes the incoming item contains a stable operation identifier.

For example:

```json
{
  "operationId": "customer-create-10482",
  "customerId": 10482,
  "name": "Sample Customer"
}
```

Every retry of that particular customer creation operation should use the same key. Generating a different key for each retry would defeat its purpose.

If you use the custom retry workflow from the previous section for a POST request, make sure the original request data and operation identifier remain available when the workflow loops back.

![Illustrative UI mockup: HTTP Request / Parameters / Headers](https://cdn.hashnode.com/uploads/covers/6b127653aa2af5b8631b30fc/2b13890d-56c6-463b-b2b2-13d1e2257f35.png)

Check whether the API supports idempotency keys and how long it retains them. Adding the header to an API that does not support it will not automatically prevent duplicate operations.

### Store processed record identifiers

If the destination API does not support idempotency keys, you can maintain a persistent record of processed operations. A database with a unique constraint can help prevent duplicate records when multiple workflow executions process the same input.

A simple table might contain the following information:

| Operation ID | Status | External record ID |
| --- | --- | --- |
| customer-10482 | Completed | CRM-501 |
| customer-10483 | Pending | Not available |
| customer-10484 | Failed | Not available |

Before processing an operation, check whether its identifier already exists. Use atomic database operations where possible, since separate read and write operations can allow concurrent executions to process the same record.

For example, a workflow that receives customer creation requests could follow this structure:

```text
Receive Customer Request
          |
          v
Check Operation Identifier
          |
          +-- Completed --> Skip Operation
          |
          +-- New --> Reserve Operation
                          |
                          v
                    Create Customer
                          |
                          v
                    Record Completion
```

The reservation must be atomic, and only the execution that successfully reserves the operation should proceed to create the customer.

Pending operations require separate handling. They might represent another execution that is still processing the request or an earlier execution that stopped before recording its result.

A local database cannot guarantee that an external API performed an operation exactly once. If the external operation succeeds but the workflow fails before recording its completion, you may need to reconcile the destination system before attempting another request.

---

## How to Investigate Workflow Failures

Even with automatic retries and error workflows, some executions will require manual investigation. The Executions section in n8n provides information about previous workflow runs and helps you identify where a problem occurred.

You can use the custom retry workflow to explore the investigation process. Configure the HTTP Request node to call the HTTP 503 endpoint and allow the workflow to exhaust its retries.

Once the execution fails, open the Executions section and select the unsuccessful run, provided your execution settings retain it.

Start by locating the Stop And Error node. Inspect its error message, then review the preceding Evaluate Response node to examine the HTTP status, retry counter, and retry decision.

The expected information after retry exhaustion is:

| Field | Expected value |
| --- | --- |
| HTTP status | 503 |
| Retry count | 4 |
| Total request attempts | 5 |
| success | false |
| shouldRetry | false |
| Final node | Stop And Error |

![Illustrative UI mockup: Evaluate Response / Expected output](https://cdn.hashnode.com/uploads/covers/6b127653aa2af5b8631b30fc/7940f7a6-493e-4983-b6ec-8b2f4aca3e06.png)

These values help distinguish a workflow that exhausted its retry policy from one that stopped because of an invalid request or incorrect credentials.

A timeout does not always mean that you need to increase the number of retries. The underlying issue could involve a reverse proxy, an external client, a network connection, or the remote service itself.

When investigating failures, record the workflow name, execution identifier, failed node, response status, retry count, and relevant timestamps.

You should also examine whether the workflow performed any external operations before failing. This is particularly relevant when the workflow creates records or modifies existing data.

These details can help you distinguish recurring configuration problems from temporary service interruptions.

---

## How to Test Your Error Handling Strategy

Testing a workflow only with successful API responses tells you very little about how it will behave during an outage. You should deliberately introduce failures and verify that each recovery path behaves as expected.

You can use the custom retry workflow from this tutorial to explore different HTTP responses by changing the HTTP Request URL.

For example, use the following endpoints to examine how the retry policy handles different status codes:

| Test URL | Expected behavior |
| --- | --- |
| [https://httpbin.org/json](https://httpbin.org/json) | Process the response normally |
| [https://httpbin.org/status/400](https://httpbin.org/status/400) | Stop without retrying |
| [https://httpbin.org/status/401](https://httpbin.org/status/401) | Report the authentication-related failure |
| [https://httpbin.org/status/429](https://httpbin.org/status/429) | Retry using the calculated delay |
| [https://httpbin.org/status/503](https://httpbin.org/status/503) | Retry until the configured limit is reached |

The HTTP 429 testing endpoint does not necessarily provide a Retry-After header. To examine the header calculation independently, create a temporary workflow containing a Manual Trigger and two Code nodes.

Configure the first Code node to Run Once for All Items and enter:

```js
return [
  {
    json: {
      statusCode: 429,
      headers: {
        'retry-after': '30'
      },
      retryCount: 0,
      body: ''
    }
  }
];
```

This produces a synthetic response containing an HTTP status code, a Retry-After header, and a retry counter.

Copy the Evaluate Response code into the second Code node and configure it to Run Once for Each Item.

Because this temporary workflow does not contain a Retry State node, replace the original retry counter expression with:

```js
const retryCount = Number($json.retryCount);
```

Leave the remaining code unchanged.

The expected output is:

```json
{
  "statusCode": 429,
  "headers": {
    "retry-after": "30"
  },
  "retryCount": 0,
  "body": "",
  "success": false,
  "shouldRetry": true,
  "delaySeconds": 30
}
```

This allows you to examine the Retry-After calculation without relying on an external service to return a particular response header.

You can also change the synthetic retry counter to four and execute the temporary workflow again. The expected values of `shouldRetry` and `delaySeconds` become false and zero, respectively.

Use the following scenarios to validate your overall error handling strategy.

| Test scenario | Expected behavior |
| --- | --- |
| API returns 200 | Process the response normally |
| API returns 400 | Stop without unnecessary retries |
| API returns 401 | Report an authentication problem |
| API returns 429 with Retry-After | Respect the requested waiting period |
| API returns 503 | Retry within the configured limit |
| Simulated recovery after two failures | Continue normal processing |
| Maximum retries reached | Stop and report the failure |
| Duplicate operation received | Apply the configured duplicate-prevention mechanism |
| Network timeout | Route through the transport error handler |
| Scheduled workflow fails | Run the associated error workflow |

The table describes expected behavior rather than recorded test results. Verify each scenario in your own n8n environment before relying on the workflow in production.

Pay particular attention to operations that create records, send emails, or trigger payments. These operations can have consequences outside n8n, even when the workflow reports that a request failed.

Once you have tested individual failures, run a small number of workflow executions concurrently in a controlled environment. This can expose problems involving shared API limits, duplicate processing, and retry attempts that occur at the same time.

---

## What to Check Before Running Your Workflow in Production

A workflow should have a clear response to failure before you allow it to run unattended. Temporary service interruptions should have a controlled recovery path, while permanent failures should provide enough information for someone to investigate.

Use built-in retries for straightforward operations and custom retry logic when you need greater control over status codes and waiting periods. Separate error workflows can help you monitor multiple automations without repeating notification logic across every workflow.

Before moving a workflow into production, check that the retry count has a defined limit, the waiting periods respect the API provider's requirements, and unsuccessful operations do not accidentally enter the successful processing branch.

As your workflows become more complex, pay attention to how retries interact with external systems. Preventing duplicate operations and preserving execution information can be just as important as recovering from an unsuccessful request.

The goal is not to eliminate every possible workflow failure. It is to make failures predictable, recoverable where appropriate, and easier to investigate when automatic recovery is not possible.

---

## Conclusion

In this tutorial, you learned how to distinguish temporary HTTP failures from errors that require corrective action. You configured Retry On Fail, routed unsuccessful requests through a separate error output and created a shared error workflow to report failures. You also used batching and waiting periods to manage API rate limits.

For requests that need more control, you built a custom retry loop that uses HTTP status codes, a retry counter, exponential backoff, jitter and the Retry-After header to decide when to send another request. The loop stops when a request succeeds, the failure is not retryable or the retry limit is reached.

Before using these techniques in your own workflows, check whether repeating an operation is safe. Use stable idempotency keys where supported, inspect failed executions and test both recovery and retry exhaustion. Start with the simplest retry strategy that meets your API requirements and add custom logic when you need it.

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "How to Handle Errors and Retries in n8n Workflows",
  "desc": "A workflow that runs successfully during testing can behave quite differently when you schedule it to run every day. An external API might stop responding, an authentication token might expire, or a s",
  "link": "https://chanhi2000.github.io/bookshelf/freecodecamp.org/n8n-error-handling-and-retries.html",
  "logo": "https://cdn.freecodecamp.org/universal/favicons/favicon.ico",
  "background": "rgba(10,10,35,0.2)"
}
```
