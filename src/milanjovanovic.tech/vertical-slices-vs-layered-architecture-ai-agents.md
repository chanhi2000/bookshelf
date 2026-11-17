---
lang: en-US
title: "Vertical Slices Aged Better Than Layered Architecture in the AI Era"
description: "Article(s) > Vertical Slices Aged Better Than Layered Architecture in the AI Era"
icon: iconfont icon-csharp
category:
  - C#
  - DotNet
  - AI
  - LLM
  - Article(s)
tag:
  - blog
  - milanjovanovic.tech
  - cs
  - c#
  - csharp
  - dotnet
  - ai
  - artificial-intelligence
  - llm
  - large-language-models
head:
  - - meta:
    - property: og:title
      content: "Article(s) > Vertical Slices Aged Better Than Layered Architecture in the AI Era"
    - property: og:description
      content: "Vertical Slices Aged Better Than Layered Architecture in the AI Era"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/milanjovanovic.tech/vertical-slices-vs-layered-architecture-ai-agents.html
prev: /programming/cs/articles/README.md
date: 2026-12-12
isOriginal: false
author: Milan Jovanović
cover: https://milanjovanovic.tech/blog-covers/mnw_224.png
---

# {{ $frontmatter.title }} 관련

```component VPCard
{
  "title": "C# > Article(s)",
  "desc": "Article(s)",
  "link": "/programming/cs/articles/README.md",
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
  name="Vertical Slices Aged Better Than Layered Architecture in the AI Era"
  desc="Vertical Slice Architecture works better with AI coding agents than layered architecture because the code for a feature lives in one file."
  url="https://milanjovanovic.tech/blog/vertical-slices-vs-layered-architecture-ai-agents"
  logo="https://milanjovanovic.tech/profile_favicon.png"
  preview="https://milanjovanovic.tech/blog-covers/mnw_224.png"/>

You can use **Vertical Slice Architecture** in your .NET projects to implement the command, handler, and endpoint for a feature in one file. This allows an agent to build a new feature by checking one vertical slice instead of four layered projects. However, you'll still want [**domain entities**](/milanjovanovic.tech/vertical-slice-architecture-where-does-the-shared-logic-live.md) for business rules and architecture tests for your module boundaries.

How should you structure .NET projects for coding agents?

I've used [**Clean Architecture**](/milanjovanovic.tech/building-your-first-use-case-with-clean-architecture.md) and [**Vertical Slice Architecture**](/milanjovanovic.tech/vertical-slice-architecture-structuring-vertical-slices.md) in my .NET projects for years.

While working on my new open-source [<VPIcon icon="fas fa-globe"/>Modular Monolith reference app](https://modularmonolith.com) on [GitHub (<VPIcon icon="iconfont icon-github"/>`m-jovanovic/modular-monolith`)](https://github.com/m-jovanovic/modular-monolith), I simplified the .NET backend from 32 layered projects down to 2 projects using vertical slices.

In this week's newsletter, I want to show you why vertical slices work better than layered projects when coding agents write feature code. And we will also look at how I use vertical slices with domain entities and architecture tests in the `Orders` module.

Let's dive in.

---

## Implementing a Feature in One Vertical Slice

Why did four layered projects slow down feature work in our `Orders` module?

When we added a feature in our old `Orders` module, we had to update four projects and use the `IOrderRepository` interface. When you ask an agent to build a feature, it has to check the handler and the `OrderRepository` class in two different projects. The agent often opens extra files it doesn't need, because those projects have code for every other feature in `Orders`.

![CancelOrder in four Clean Architecture projects, compared to one vertical slice file.](https://milanjovanovic.tech/blogs/mnw_224/layered_vs_vsa_module.png)

Now let's see how we can implement `CancelOrder` as a [vertical slice (<VPIcon icon="iconfont icon-github"/>`m-jovanovic/modular-monolith`)](https://github.com/m-jovanovic/modular-monolith/blob/d64130705abef55a2794bb4f487348025b6f7035/src/Api/Modules/Orders/Features/Orders/CancelOrder.cs) in our `Orders` module. We don't use the `IOrderRepository` interface, and we implement the command, handler, and endpoint in one file:

```cs title="src/Api/Modules/Orders/Features/Orders/CancelOrder.cs"
public sealed record CancelOrderCommand(Guid OrderId, string Reason);

internal sealed class CancelOrderCommandHandler(
    TimeProvider timeProvider,
    IValidator<CancelOrderCommand> validator,
    OrdersDbContext dbContext)
{
    public async Task<Result> Handle(CancelOrderCommand command, CancellationToken ct = default)
    {
        if (await validator.ValidateToErrorAsync(command, ct) is Error validationError)
            return validationError;

        Order? order = await dbContext.Orders
            .Include(o => o.Items)
            .SingleOrDefaultAsync(o => o.Id == command.OrderId, ct);
        if (order is null)
            return Result.Failure(OrderErrors.NotFound(command.OrderId));

        Result result = order.Cancel(command.Reason, timeProvider.GetUtcNow().UtcDateTime);
        if (result.IsFailure)
            return result;

        await dbContext.SaveChangesAsync(ct);
        return Result.Success();
    }
}

internal static class CancelOrderEndpoint
{
    public static void MapEndpoint(IEndpointRouteBuilder app) =>
        app.MapPost("api/orders/{id:guid}/cancel", async (
            Guid id, string? reason, CancelOrderCommandHandler handler, CancellationToken ct) =>
        {
            Result result = await handler.Handle(
                new CancelOrderCommand(id, reason ?? "Cancelled via API"), ct);
            return result.Match(Results.NoContent, ApiResults.Problem);
        });
}
```

In the `CancelOrderCommandHandler` class, we inject `OrdersDbContext` and validate the command before we load the `Order` entity. If the order isn't in the database, our handler returns an error, and the `CancelOrderEndpoint` class maps the `Result` to the response. When you want an agent to build a new feature in `Orders`, you point it to this vertical slice and it will follow the same structure.

---

## Comparing the Cost of Both Architectures

I also wanted to see if vertical slices are cheaper when you work with a coding agent. So I built the same meeting room booking API twice, once with Clean Architecture and once with vertical slices. You'll find both apps in this [GitHub repository (<VPIcon icon="iconfont icon-github"/>`m-jovanovic/ca-vs-vsa-agent-benchmark`)](https://github.com/m-jovanovic/ca-vs-vsa-agent-benchmark).

I gave Claude Code the same five tasks in each app, and I ran every task five times. All 50 runs passed the tests, but the five tasks cost $3.70 on average with Clean Architecture and $3.33 with vertical slices. That's about 10% less for the same work.

I think it's cheaper because the agent doesn't have to open as many files. With Clean Architecture, it read 144 files and changed 52 source files across the five tasks. With vertical slices, it read 81 files and changed 28.

![Cost, files read, and files changed with Clean Architecture and vertical slices.](https://milanjovanovic.tech/blogs/mnw_224/benchmark_results.png)

Keep in mind that these are small apps, and I only tested Claude Code with Opus 5.5. Fixing a simple bug also cost about the same in both apps, so don't expect to save 10% on every task.

---

## Running Agents in Parallel and Testing Slices

What happens when you run two agents at the same time on different features?

Let's say one agent builds `CancelOrder`, and another agent builds `PlaceOrder` in a layered module with shared `OrdersEndpoints` and `OrderRepository` classes. Both agents will update those classes, so you'll get merge conflicts even though the features aren't related.

![Two agents edit the same classes in a layered module, but separate files with vertical slices.](https://milanjovanovic.tech/blogs/mnw_224/parallel_agents.png)

With vertical slices, new features mostly add code. Each agent builds a vertical slice in a separate file, and they only share a few lines in the `OrdersModule` class where we register the handlers and endpoints.

There is one potential problem when you mock the `OrdersDbContext` class in your unit tests. Your unit test won't fail when a database query doesn't work in PostgreSQL. You'll want to write [**slice integration tests**](/milanjovanovic.tech/how-to-test-vertical-slice-architecture.md) that call the endpoint with PostgreSQL.

---

## Enforcing Business Rules and Module Boundaries

However, vertical slices can cause problems if you repeat business rules across your handlers. Notice that in our `Handle` method, we cancel the order by calling the `Cancel` method on the `Order` entity. When we implement business rules on the `Order` entity, an agent updating one vertical slice won't need to update another handler.

In our [**modular monolith**](/milanjovanovic.tech/where-vertical-slices-fit-inside-the-modular-monolith-architecture.md), all five modules are now in one .NET project, and the compiler won't stop classes in `Orders` from using internal types in another module.

How can we enforce our module boundaries in one project?

By writing architecture tests with `NetArchTest`:

```cs
[Theory]
[MemberData(nameof(ModuleNames))]
public void Module_ShouldOnlyUseOtherModules_ThroughTheirContracts(string moduleName)
{
    ModuleDescriptor current = ModuleDescriptorCatalog.Get(moduleName);

    string[] forbidden = ModuleDescriptorCatalog.All
        .Where(m => m.Name != moduleName)
        .SelectMany(m => m.InternalNamespacesAndRootTypes())
        .ToArray();

    TestResult result = ModuleDescriptorCatalog.TypesIn(current.RootNamespace)
        .Should()
        .NotHaveDependencyOnAny(forbidden)
        .GetResult();

    Assert.True(result.IsSuccessful);
}
```

We load the internal types from the other modules with the `ModuleDescriptorCatalog` class, and check our rule by calling the `NotHaveDependencyOnAny` method. If an agent uses another module's `DbContext` in our `Orders` module, this test will fail right away.

Notice that `NetArchTest` doesn't check SQL strings, so we have another test that checks the PostgreSQL schemas in our queries and enforces our [**module boundaries**](/milanjovanovic.tech/where-to-draw-module-boundaries.md).

---

## Summary

I think using vertical slices is a great way to structure your .NET projects when coding agents write feature code. An agent has fewer files to check, and the same work cost about 10% less in my benchmark.

You can also take a look at my [**Vertical Slice Architecture template**](https://milanjovanovic.tech/templates/vertical-slice-architecture) for your .NET projects.

---

## Frequently Asked Questions

::: details Why does Vertical Slice Architecture work well with AI coding agents?

All the code for a single use case is grouped inside one file. This simplifies the development experience because it's easy to find all the components for a feature in one place. An agent doesn't have to search across four projects when you ask it to build a new feature.

:::

::: details Does Clean Architecture stop working with AI coding agents?

No, Clean Architecture still works well, but it forces you to make changes in four different layers to implement one feature. More abstractions between layers give coding agents more files to read, and you'll run into conflicts on shared classes.

:::

::: details How do vertical slices reduce merge conflicts with parallel AI agents?

New features in a vertical slice project mostly add code, so you won't have to worry about side effects in shared code. Vertical slices narrowly focus on a single feature, which allows two coding agents to treat each use case separately and use EF Core directly without editing shared repository files.

:::

::: details Where should shared business logic live in Vertical Slice Architecture?

The goal is to move as much of the business logic as possible into the domain. Otherwise, the important parts of your business rules end up scattered all over the application, which makes adding new features more difficult. It's easy to test behavior when it's encapsulated in the domain class, and you won't repeat the same rules across different slices.

:::

::: details How do you prevent style drift across vertical slices when AI writes the code?

Architecture tests are automated tests that verify the structure and design of your code. You can write them quickly in your test project to enforce your module dependencies on every build, and point the agent to an existing slice so it won't drift from your conventions.

:::

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "Vertical Slices Aged Better Than Layered Architecture in the AI Era",
  "desc": "Vertical Slice Architecture works better with AI coding agents than layered architecture because the code for a feature lives in one file.",
  "link": "https://chanhi2000.github.io/bookshelf/milanjovanovic.tech/vertical-slices-vs-layered-architecture-ai-agents.html",
  "logo": "https://milanjovanovic.tech/profile_favicon.png",
  "background": "rgba(79,70,229,0.2)"
}
```
