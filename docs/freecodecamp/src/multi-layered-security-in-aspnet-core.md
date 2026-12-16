---
lang: en-US
title: "Build a Multi-Layered Security Architecture for Enterprise Web Apps Using ASP.NET Core"
description: "Article(s) > Build a Multi-Layered Security Architecture for Enterprise Web Apps Using ASP.NET Core"
icon: iconfont icon-csharp
category:
  - C#
  - DevOps
  - Security
  - JWT
  - Article(s)
tag:
  - blog
  - freecodecamp.org
  - c#
  - cs
  - csharp
  - dotnet
  - devops
  - sec
  - security
  - jwt
  - json-web-token
head:
  - - meta:
    - property: og:title
      content: "Article(s) > Build a Multi-Layered Security Architecture for Enterprise Web Apps Using ASP.NET Core"
    - property: og:description
      content: "Build a Multi-Layered Security Architecture for Enterprise Web Apps Using ASP.NET Core"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/freecodecamp.org/multi-layered-security-in-aspnet-core.html
prev: /programming/cs/articles/README.md
date: 2026-12-19
isOriginal: false
author:
  - name: Gopinath Karunanithi
    url: https://freecodecamp.org/news/author/gopinathtts/
cover: https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/cd121cd9-ca86-4109-965e-e64123c64d4e.png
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
  "title": "JWT > Article(s)",
  "desc": "Article(s)",
  "link": "/devops/security-jwt/articles/README.md",
  "logo": "/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

[[toc]]

---

<SiteInfo
  name="Build a Multi-Layered Security Architecture for Enterprise Web Apps Using ASP.NET Core"
  desc="In this article, you'll learn how to build a secure enterprise web application using ASP.NET Core with authentication, authorization, input validation, database security, and monitoring. I'll explain "
  url="https://freecodecamp.org/news/multi-layered-security-in-aspnet-core"
  logo="https://cdn.freecodecamp.org/universal/favicons/favicon.ico"
  preview="https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/cd121cd9-ca86-4109-965e-e64123c64d4e.png"/>

In this article, you'll learn how to build a secure enterprise web application using ASP.NET Core with authentication, authorization, input validation, database security, and monitoring.

I'll explain how to build a multi-layered security architecture for enterprise web apps using ASP.NET Core and .NET 10. We'll cover HTTPS, rate limiting, authentication, role-based and resource-based authorization, and input validation. We'll also go over SQL injection prevention, XSS and CSRF protection, database security, tenant isolation, secrets management, and monitoring.

Through practical examples you'll learn how multiple security controls work together to protect sensitive data, reduce vulnerabilities, and strengthen application security. We'll also discuss security testing, production deployment, & situations where additional security complexity may not be necessary.

---

## Introduction

Enterprise web apps don't typically operate in isolation. They manage employee accounts, customer information, financial records, internal business operations, and APIs consumed by multiple applications. As these systems grow, their security requirements become more complicated.

Consider an enterprise employee management application built with ASP.NET Core. Employees use it to access personal records, managers review departmental information, and administrators manage accounts and permissions. The application also communicates with a SQL Server database and exposes APIs to external clients.

A vulnerability in any of these components can expose sensitive information or allow unauthorized operations. An attacker who obtains a valid user account might attempt to access another employee's records. A poorly protected API could be overwhelmed with requests, while an improperly constructed database query could expose confidential information through SQL injection.

Implementing authentication alone doesn't solve these problems. Authentication establishes a user's identity, but it doesn't automatically determine which records that user can access. Similarly, HTTPS protects communication between clients and servers, but it doesn't prevent malicious requests from reaching application endpoints.

This is where a **multi-layered security architecture**, also known as defense in depth, becomes important.

Instead of depending on one security mechanism, defense in depth combines independent security controls across the application, infrastructure, database, and operational environments. If one control fails, other layers can reduce the impact of the compromise.

ASP.NET Core provides several built-in capabilities for implementing this architecture, including authentication middleware, authorization policies, rate limiting, data protection, anti-forgery services, and secure configuration options.

In this tutorial, we'll build a practical security architecture around an enterprise employee management API using ASP.NET Core and .NET 10. We'll explore how to secure incoming requests, authenticate users, enforce permissions, validate data, protect database operations, and monitor suspicious activity.

You'll learn how to add these key security features while also understanding where each control belongs and how these controls work together.

---

## 1. Prerequisites and Development Environment

Before implementing the architecture, you should understand the fundamentals of C#, ASP.NET Core Web APIs, HTTP communication, and relational databases.

- Basic knowledge of C# and object-oriented programming.
- Familiarity with ASP.NET Core controllers, middleware, and dependency injection.
- Understanding of HTTP methods, status codes, and request headers.
- Basic knowledge of SQL and Entity Framework Core.
- Familiarity with authentication concepts, including JWT, OAuth 2.0, and OpenID Connect.
- Basic understanding of application configuration and environment variables.

### Create the ASP.NET Core Project

Start by creating a Web API project:

```sh
dotnet new webapi -n EnterpriseSecureApi
cd EnterpriseSecureApi
```

Install the required packages as needed:

```sh
dotnet add package Microsoft.AspNetCore.Authentication.JwtBearer
dotnet add package Microsoft.AspNetCore.Identity.EntityFrameworkCore
dotnet add package Microsoft.EntityFrameworkCore.SqlServer
dotnet add package FluentValidation
dotnet add package FluentValidation.DependencyInjectionExtensions
dotnet add package Serilog.AspNetCore
```

Use package versions compatible with your target .NET framework.

---

## 2. Understanding the Multi-Layered Security Architecture

Before writing security-related code, it helps to understand how requests move through the application.

Imagine an employee accessing a protected API endpoint. The request should pass through several security controls before the application returns sensitive information.

Our architecture will contain seven security layers.

1. Network and transport security: Protects communication through HTTPS, TLS, and security headers.
2. Perimeter and request protection: Restricts excessive requests and resource consumption.
3. Authentication: Verifies user identities using ASP.NET Core Identity and an appropriate identity provider.
4. Authorization: Enforces roles, claims, permissions, and resource-level access.
5. Application security: Validates incoming data and prevents common application vulnerabilities.
6. Data security: Protects database operations, sensitive information, and encryption keys.
7. Monitoring and operational security: Records security events, manages secrets, and detects suspicious behavior.

The request flow looks like this:

```plaintext
           Client Application
                     |
                     v
                HTTPS / TLS
                     |
                     v
          Reverse Proxy / WAF
                     |
                     v
             ASP.NET Core API
                     |
             Rate Limiting
                     |
             Authentication
                     |
              Authorization
                     |
             Input Validation
                     |
              Business Logic
                     |
             Entity Framework
                     |
                     v
               SQL Server

       Logging, Auditing, and Monitoring
           Across All Security Layers
```
<!-- TODO: mermaid화 -->

Not every security control belongs in middleware. For example, HTTPS configuration may involve the reverse proxy, while authorization decisions may require application-level knowledge about a particular employee or department.

This separation is important because a secure architecture should protect the entire request lifecycle rather than depend on a single component.

---

## 3. Layer One: Network and Transport Security

The first security layer protects communication between clients, reverse proxies, and the ASP.NET Core application.

Even if an application has strong authentication and authorization, transmitting credentials or confidential information over an insecure connection can expose that information to attackers.

### 3.1 Enforce HTTPS and TLS

HTTPS encrypts communication between clients and servers using TLS. It helps prevent attackers from intercepting or modifying sensitive information during transmission.

ASP.NET Core supports HTTPS redirection and HTTP Strict Transport Security (HSTS).

Configure them in <VPIcon icon="iconfont icon-csharp"/>`Program.cs:`

```cs title="Program.cs"
var app = builder.Build();

if (!app.Environment.IsDevelopment())
{
    app.UseHsts();
}

app.UseHttpsRedirection();
```

`UseHttpsRedirection()` redirects HTTP requests to HTTPS, while `UseHsts()` instructs supported browsers to use HTTPS for future connections.

In production, configure valid TLS certificates at the application server or trusted reverse proxy. Also ensure that forwarded headers are accepted only from known proxies. Otherwise, an attacker may manipulate forwarded scheme or client-IP information.

### 3.2 Configure HTTP Security Headers

HTTP security headers provide additional browser-level protections.

Some important headers include:

| **Header** | **Security purpose** |
| :--- | :--- |
| Content-Security-Policy | Restricts permitted content sources |
| X-Content-Type-Options | Prevents MIME-type sniffing |
| Referrer-Policy | Controls referrer information |
| Strict-Transport-Security | Enforces HTTPS in supported browsers |
| Content-Security-Policy: frame-ancestors | Restricts which sites can embed the application |

You can add basic security headers through custom middleware:

```cs title="Program.cs"
app.Use(async (context, next) =>
{
    context.Response.Headers[
        "X-Content-Type-Options"] = "nosniff";

    context.Response.Headers[
        "Referrer-Policy"] = "strict-origin-when-cross-origin";

    await next();
});
```

For Content Security Policy, configure a policy that matches the application's actual resource requirements.

For example:

```plaintext
Content-Security-Policy:
default-src 'self';
object-src 'none';
base-uri 'self';
frame-ancestors 'none';
```

This is an illustrative starting point. Applications using external scripts, fonts, or other resources need an appropriately tested policy.

### 3.3 Configure Cross-Origin Resource Sharing

Enterprise applications frequently have separate frontend and backend deployments.

For example:

- Frontend: `https://app.example.com`
- Backend API: `https://api.example.com`

Configure CORS to allow only the required frontend origin:

```cs title="Program.cs"
builder.Services.AddCors(options =>
{
    options.AddPolicy("EnterprisePolicy", policy =>
    {
        policy
            .WithOrigins("https://app.example.com")
            .WithMethods("GET", "POST", "PUT")
            .WithHeaders("Content-Type", "Authorization");
    });
});
```

Register the policy in the middleware pipeline:

```cs title="Program.cs"
app.UseCors("EnterprisePolicy");
```

Avoid unrestricted wildcard origins in applications handling sensitive information.

CORS is also frequently misunderstood. It's a browser-enforced cross-origin policy, not an authentication mechanism. A request that bypasses browser restrictions can still reach an API unless the API independently enforces authentication and authorization.

---

## 4. Layer Two: Perimeter Protection and Request-Level Security

The next layer controls how incoming requests consume application resources.

An authenticated user can still overload an API by sending excessive requests. Similarly, an unauthenticated attacker can repeatedly attempt to access login endpoints.

Request-level protection helps limit these risks.

### 4.1 Implement Rate Limiting

ASP.NET Core provides built-in rate-limiting middleware.

For example, we can configure an API policy that permits 100 requests per minute:

```cs title="Program.cs"
using System.Threading.RateLimiting;
using Microsoft.AspNetCore.RateLimiting;

builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode =
        StatusCodes.Status429TooManyRequests;

    options.AddFixedWindowLimiter("api", limiter =>
    {
        limiter.PermitLimit = 100;
        limiter.Window = TimeSpan.FromMinutes(1);
        limiter.QueueLimit = 0;
        limiter.AutoReplenishment = true;
    });
});
```

Apply the middleware and policy:

```cs title="Program.cs"
app.UseRouting();

app.UseRateLimiter();

app.MapGet("/api/reports", () =>
{
    return Results.Ok("Report data");
})
.RequireRateLimiting("api");
```

When the configured limit is exceeded, the API returns HTTP

You can also create different policies for different operations.

For example:

| **Endpoint** | **Example policy** |
| :--- | :--- |
| Login | Strict request limit |
| Password reset | Strict request limit |
| Employee search | Moderate request limit |
| Report generation | Concurrency or request limit |
| Public read-only API | Higher request limit |

These values are examples, not universal production limits. Actual limits should reflect endpoint cost, expected traffic, and business requirements.

::: important

The built-in in-memory rate limiter maintains separate counters for each application instance. If your application runs behind a load balancer with multiple instances, a shared gateway or distributed rate-limiting implementation may be necessary. Rate limiting also doesn't replace dedicated DDoS protection.

:::

### 4.2 Restrict Request Size and Resource Consumption

Large requests can consume excessive memory, CPU, and processing time.

For example, an employee API shouldn't accept an unlimited JSON payload or an unrestricted file upload.

Consider the following controls:

- Set maximum request-body sizes
- Limit uploaded file sizes
- Restrict pagination parameters
- Apply timeouts to expensive operations
- Limit the complexity of search and reporting requests
- Reject unexpected content types

A pagination endpoint should also enforce reasonable limits:

```cs title="Program.cs"
public IActionResult GetEmployees(
    int page = 1,
    int pageSize = 20)
{
    page = Math.Max(page, 1);

    pageSize = Math.Clamp(pageSize, 1, 100);

    // Query employees using validated pagination values.

    return Ok();
}
```

This prevents clients from requesting an unnecessarily large number of records in one operation.

---

## 5. Layer Three: Authentication Using ASP.NET Core Identity and JWT

Authentication establishes the identity of a user or application. For an enterprise employee management system, different users need different authentication experiences. Employees may sign in through an organizational identity provider, while administrators may be required to complete multi-factor authentication.

ASP.NET Core supports integration with identity systems and provides ASP.NET Core Identity for application-level user management.

### 5.1 Configure ASP.NET Core Identity

ASP.NET Core Identity provides functionality for managing:

- User registration and login
- Password hashing and verification
- Account lockout
- Email confirmation
- Password recovery
- Multi-factor authentication
- Security stamps

For an application managing its own user accounts, configure Identity with Entity Framework Core.

For example, define an application user:

```cs title="Program.cs"
using Microsoft.AspNetCore.Identity;

public class ApplicationUser : IdentityUser
{
    public string Department { get; set; } = "";
}
```

A typical Identity configuration uses an Identity database context and the relevant user and role stores:

```cs title="Program.cs"
builder.Services
    .AddIdentityCore<ApplicationUser>(options =>
    {
        options.Password.RequiredLength = 12;

        options.Lockout.MaxFailedAccessAttempts = 5;

        options.Lockout.DefaultLockoutTimeSpan =
            TimeSpan.FromMinutes(15);
    })
    .AddRoles<IdentityRole>()
    .AddEntityFrameworkStores<ApplicationDbContext>()
    .AddSignInManager();
```

This example establishes account-management services. A complete sign-in implementation also needs the appropriate authentication scheme and account-management endpoints.

Password policies should be based on current organizational security requirements. Avoid relying exclusively on complexity rules. Secure password storage, MFA, breached-password checks, and protection against automated login attempts are also important.

### 5.2 Implement Multi-Factor Authentication

Attackers can steal passwords through phishing, credential reuse, or malware. Multi-factor authentication adds another verification step and helps prevent this.

Common approaches include:

- Authenticator applications using TOTP
- Passkeys using WebAuthn
- Hardware security keys
- Recovery codes

For an enterprise application, you should require stronger authentication for administrators and sensitive operations. For example, changing user permissions or exporting confidential employee records may require an additional authentication step.

### 5.3 Configure JWT Bearer Authentication

JSON Web Tokens are commonly used when an API needs to validate authenticated requests from web, mobile, or other services.

A JWT contains claims about the subject and token context. It's digitally signed so that the receiving API can verify its integrity.

For production applications, use a trusted identity provider to issue access tokens rather than building a custom token-issuing system without a strong reason.

Configure JWT bearer authentication:

```cs title="Program.cs"
using Microsoft.AspNetCore.Authentication.JwtBearer;

builder.Services
    .AddAuthentication(
        JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.Authority =
            "https://identity.example.com";

        options.Audience = "enterprise-api";
    });
```

The API must validate the token's digital signature with the issuer, audience, and expiration date.

The API should reject tokens that fail these checks. Merely decoding a JWT and reading its claims isn't authentication.

### 5.4 Secure the Token Lifecycle

Token security doesn't end when a user successfully signs in.

Consider employing these practices for additional security:

- Use short-lived access tokens
- Implement refresh-token rotation where applicable
- Protect refresh tokens against theft
- Revoke refresh tokens when users sign out or accounts are compromised
- Avoid logging tokens
- Never place sensitive information inside JWT claims unnecessarily
- Use secure storage appropriate to the client architecture

For browser applications, carefully evaluate whether secure, HttpOnly cookies with an appropriate anti-forgery strategy are preferable to storing bearer tokens in browser-accessible storage.

---

## 6. Layer Four: Authorization with RBAC, Claims, and Resource-Based Policies

Authentication determines who's making a request. Authorization, on the other hand, determines whether that identity has permission to perform the requested operation.

This distinction becomes particularly important in enterprise applications.

Imagine three user roles:

| **Role** | **Access** |
| :--- | :--- |
| Administrator | Manage users, roles, and system settings |
| Manager | View reports and manage assigned employees |
| Employee | View personal information and assigned tasks |

ASP.NET Core supports several authorization approaches that can be combined.

### 6.1 Implement Role-Based Authorization

Role-based access control (RBAC) assigns permissions according to user roles.

For example, only administrators should be able to delete employee accounts.

```cs title="Program.cs"
[Authorize(Roles = "Administrator")]
[HttpDelete("{id}")]
public IActionResult DeleteEmployee(int id)
{
    return NoContent();
}
```

If an authenticated employee attempts to access this endpoint without the required role, ASP.NET Core denies access.

Role-based authorization works well for broad permission boundaries. But it becomes less flexible when access depends on a user's department, organization, ownership, or other attributes.

### 6.2 Implement Claims-Based Authorization

Claims provide additional information about an authenticated identity.

An enterprise application might use claims such as:

```plaintext
sub: user-102
department: finance
tenant_id: organization-25
permission: reports.read
```

These claims can support more specific authorization decisions.

Define an authorization policy:

```cs title="Program.cs"
builder.Services.AddAuthorization(options =>
{
    options.AddPolicy("CanManageReports",
        policy =>
        {
            policy.RequireClaim(
                "permission",
                "reports.manage");
        });
});
```

Apply the policy to an endpoint:

```cs title="Program.cs"
[Authorize(Policy = "CanManageReports")]
[HttpGet("reports/manage")]
public IActionResult ManageReports()
{
    return Ok("Report management access granted.");
}
```

Claims should come from a trusted identity system or be established through trusted server-side processes. Never trust a client-submitted department or permission value as proof of authorization.

### 6.3 Implement Resource-Based Authorization

Role checks alone can't handle every enterprise access requirement. For example, a manager may be allowed to view employee records but only for employees in their assigned department.

A resource-based authorization handler can enforce this rule.

First, define a requirement:

```cs title="Program.cs"
using Microsoft.AspNetCore.Authorization;

public class EmployeeAccessRequirement
    : IAuthorizationRequirement
{
}
```

Next, implement the handler:

```cs title="Program.cs"
public class EmployeeAccessHandler
    : AuthorizationHandler<EmployeeAccessRequirement, Employee>
{
    protected override Task HandleRequirementAsync(
        AuthorizationHandlerContext context,
        EmployeeAccessRequirement requirement,
        Employee employee)
    {
        var userId = context.User.FindFirst(
            System.Security.Claims.ClaimTypes.NameIdentifier
        )?.Value;

        var department = context.User.FindFirst(
            "department")?.Value;

        bool isAdmin = context.User.IsInRole("Administrator");

        if (isAdmin || employee.UserId == userId)
        {
            context.Succeed(requirement);
        }
        else if (
            context.User.IsInRole("Manager") &&
            employee.Department == department)
        {
            context.Succeed(requirement);
        }

        return Task.CompletedTask;
    }
}
```

Register the handler and requirement:

```cs title="Program.cs"
builder.Services.AddAuthorization(options =>
{
    options.AddPolicy("EmployeeAccess",
        policy =>
        {
            policy.Requirements.Add(
                new EmployeeAccessRequirement());
        });
});

builder.Services.AddScoped<
    IAuthorizationHandler,
    EmployeeAccessHandler>();
```

Now, the controller can evaluate access against an actual employee record:

```cs title="Program.cs"
[Authorize]
[HttpGet("{id}")]
public async Task<IActionResult> GetEmployee(int id)
{
    var employee = await _db.Employees.FindAsync(id);

    if (employee == null)
    {
        return NotFound();
    }

    var result = await _authorizationService.AuthorizeAsync(
        User,
        employee,
        "EmployeeAccess");

    if (!result.Succeeded)
    {
        return Forbid();
    }

    return Ok(employee);
}
```

The controller needs injected instances of the database context and `IAuthorizationService.`

This example demonstrates the important difference between endpoint authorization and resource authorization. A user may have permission to call an employee endpoint but still lack permission to view a particular employee's record.

### 6.4 Prevent Insecure Direct Object Reference (IDOR)

IDOR occurs when an application exposes direct object references without properly checking whether the current user can access the referenced resource.

Consider this vulnerable implementation:

```cs title="Program.cs"
var employee = await _db.Employees.FindAsync(id);

return Ok(employee);
```

If the application only checks whether the user is authenticated, an employee might change the ID in the URL and retrieve another employee's information.

::: tip For example:

`GET /api/employees/102`

Changing the identifier to:

`GET /api/employees/103`

shouldn't grant access to another employee's record.

:::

The resource-based authorization approach addresses this problem by checking ownership, department membership, or administrative permissions before returning the resource.

---

## 7. Layer Five: Input Validation and Application Security

Every incoming request should be treated as untrusted, even when it comes from an authenticated user.

Attackers can submit unexpected values, oversized payloads, malformed JSON, and carefully crafted input intended to exploit application vulnerabilities.

### 7.1 Implement Server-Side Input Validation

Suppose our application allows administrators to create employee records.

The request should contain valid information:

```cs title="Program.cs"
public class CreateEmployeeRequest
{
    public string Name { get; set; } = "";

    public string Email { get; set; } = "";

    public int Age { get; set; }
}
```

We can use FluentValidation to define validation rules:

```cs title="Program.cs"
using FluentValidation;

public class CreateEmployeeValidator
    : AbstractValidator<CreateEmployeeRequest>
{
    public CreateEmployeeValidator()
    {
        RuleFor(x => x.Name)
            .NotEmpty()
            .MinimumLength(3)
            .MaximumLength(100);

        RuleFor(x => x.Email)
            .NotEmpty()
            .EmailAddress();

        RuleFor(x => x.Age)
            .InclusiveBetween(18, 65);
    }
}
```

Register the validator:

```cs title="Program.cs"
builder.Services.AddValidatorsFromAssemblyContaining<
    CreateEmployeeValidator>();
```

Inject it into the controller and execute validation:

```cs title="Program.cs"
[HttpPost]
public async Task<IActionResult> CreateEmployee(
    CreateEmployeeRequest request,
    [FromServices] IValidator<CreateEmployeeRequest> validator)
{
    var validationResult = await validator.ValidateAsync(request);

    if (!validationResult.IsValid)
    {
        return BadRequest(validationResult.Errors);
    }

    // Continue with business logic and persistence.

    return Ok("Employee created.");
}
```

This example keeps validation explicit rather than assuming that registering a FluentValidation validator automatically validates every MVC request.

Validation should cover:

- Required fields
- Data types and formats
- Maximum field lengths
- Allowed values
- Numeric ranges
- Relationships between fields
- Business-specific constraints

Client-side validation improves usability, but it can't replace server-side validation.

### 7.2 Prevent SQL Injection

SQL injection occurs when untrusted input is incorporated into a database query in an unsafe way.

Consider this vulnerable example:

```cs title="Program.cs"
var sql =
    "SELECT * FROM Employees WHERE Name = '" +
    employeeName + "'";
```

An attacker may manipulate the input to change the meaning of the query.

Entity Framework Core reduces this risk when used through parameterized LINQ queries:

```cs title="Program.cs"
var employees = await _db.Employees
    .Where(e => e.Name == employeeName)
    .ToListAsync();
```

If raw SQL is necessary, use parameterized queries:

```cs title="Program.cs"
var employees = await _db.Employees
    .FromSqlInterpolated(
        $"SELECT * FROM Employees WHERE Name = {employeeName}")
    .ToListAsync();
```

Avoid building SQL statements through string concatenation.

Also, remember that parameterization doesn't automatically make dynamic table names, column names, or SQL fragments safe. Such elements should be selected from trusted allowlists.

Use least-privilege database permissions as an additional security boundary.

### 7.3 Prevent Cross-Site Scripting (XSS)

Cross-site scripting occurs when an application allows malicious content to execute as JavaScript in another user's browser.

For example, an attacker might submit a malicious value in an employee profile field.

If the application later renders that value as executable HTML, other users could be exposed to the attack.

For ASP.NET Core applications:

- Use Razor's default HTML encoding
- Avoid rendering untrusted content through `Html.Raw()`
- Apply context-aware output encoding
- Sanitize user-generated HTML when rich-text functionality is required
- Configure Content Security Policy as an additional defense

Input validation alone doesn't prevent XSS. The application must also handle output safely.

### 7.4 Prevent Cross-Site Request Forgery (CSRF)

CSRF attacks attempt to make an authenticated user's browser perform unwanted actions.

This is particularly relevant when authentication relies on cookies because browsers automatically attach applicable cookies to requests.

ASP.NET Core provides anti-forgery services to help protect state-changing operations.

Register anti-forgery services:

```cs title="Program.cs"
builder.Services.AddAntiforgery(options =>
{
    options.HeaderName = "X-CSRF-TOKEN";
});
```

For a cookie-authenticated application, generate an anti-forgery token and require the corresponding token on protected state-changing requests.

For example, an MVC controller can validate the token:

```cs title="Program.cs"
[HttpPost]
[ValidateAntiForgeryToken]
public IActionResult UpdateEmployee(Employee employee)
{
    // Perform the authorized update.

    return Ok();
}
```

For JavaScript clients, the anti-forgery token must be obtained through an appropriate server-generated mechanism and sent in the configured header.

Don't assume that every bearer-token API needs the same CSRF configuration. Evaluate how credentials are stored and transmitted by the client.

### 7.5 Secure File Uploads

Enterprise applications frequently allow users to upload employee documents, profile photographs, and reports.

An unrestricted upload feature can introduce serious security risks.

You should implement the following controls:

- Allow only required file extensions
- Verify actual file signatures rather than trusting extensions alone
- Limit file size
- Generate random server-side filenames
- Store uploaded files outside the publicly accessible web root
- Scan files for malware where appropriate
- Prevent uploaded files from being executed
- Restrict download access through authorization checks

For sensitive documents, store files in private object storage and issue downloads only after the application verifies the user's permissions.

---

## 8. Layer Six: Data Protection and Database Security

Securing application endpoints isn't enough if the database itself is accessible through weak credentials or improperly protected connections.

This layer protects information after it enters the persistence system.

### 8.1 Secure Database Access

An ASP.NET Core application should connect to SQL Server using a dedicated database account with only the permissions required by the application.

Avoid using database administrator credentials for routine application operations.

For example:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost;
     Database=EnterpriseDb;
     Integrated Security=True;
     Encrypt=True;
     TrustServerCertificate=False;"
  }
}
```

This is an example of a development connection configuration. Production environments should use managed credentials or securely injected connection settings.

Other database protections include:

- Restricting database access to trusted networks
- Enforcing encrypted database connections
- Separating application and administrative database accounts
- Reviewing database permissions
- Monitoring unusual database activity
- Applying database security updates

### 8.2 Protect Sensitive Data at Rest

Enterprise databases may contain employee addresses, financial information, and confidential business records.

Depending on the sensitivity of the data, consider these approaches:

1. **Encryption at rest:** Database-level encryption, such as SQL Server Transparent Data Encryption, protects database files and backups against certain forms of unauthorized offline access.
2. **Column-level encryption:** Particularly sensitive fields may require additional protection at the application or database column level.
3. **Data minimization:** Avoid collecting and storing information that the application doesn't actually need.
4. **Password hashing:** Passwords should be stored using an appropriate password-hashing mechanism, such as the one provided by ASP.NET Core Identity. Passwords shouldn't be stored as reversible encrypted values.

Remember that encryption at rest doesn't automatically protect information from an attacker who already has authorized access to the running application or database.

### 8.3 Configure ASP.NET Core Data Protection

ASP.NET Core Data Protection provides APIs for protecting application data through cryptographic operations.

It's used by framework features such as authentication cookies and anti-forgery tokens.

In production environments, data-protection keys must be managed carefully.

Consider the following requirements:

- Persist keys outside temporary application storage
- Protect keys at rest
- Restrict access to the key repository
- Configure appropriate key rotation

Share the key ring between application instances that need to decrypt the same protected data.

For example, a multi-instance deployment shouldn't rely on separate temporary key rings if users' authentication cookies need to work across all instances.

A lost or incompatible key ring can invalidate protected application data and user sessions.

### 8.4 Implement Tenant-Level Data Isolation

Many enterprise applications serve multiple organizations through one application deployment.

For example:

```plaintext
Enterprise Application
       |
       +---- Tenant A
       |       |
       |       +---- Employees
       |       +---- Reports
       |
       +---- Tenant B
               |
               +---- Employees
               +---- Reports
```

A user belonging to Tenant A must never access Tenant B's records.

A common mistake is accepting a tenant identifier directly from the request and using it without checking the authenticated user's membership.

Instead, derive the tenant context from a trusted authenticated identity and verify access before executing queries.

For example:

```cs title="Program.cs"
var tenantId = User.FindFirst("tenant_id")?.Value;

if (string.IsNullOrWhiteSpace(tenantId))
{
    return Forbid();
}

var employees = await _db.Employees
    .Where(e => e.TenantId == tenantId)
    .ToListAsync();
```

This is an illustrative tenant filter. Production applications should enforce tenant isolation consistently across every relevant query and write operation, ideally through a centralized data-access boundary and additional database safeguards where appropriate.

---

## 9. Layer Seven: Secrets Management, Logging, and Monitoring

Security doesn't end when the application is deployed. Enterprise applications need ongoing monitoring to identify suspicious activity and respond to potential incidents.

### 9.1 Implement Secure Secrets Management

Applications require credentials to communicate with databases, identity providers, and external services.

Hardcoding these values creates unnecessary security risks. You should avoid placing the following information directly in source code:

- Database passwords
- API keys
- JWT signing credentials
- Encryption keys
- Third-party service credentials

For development, ASP.NET Core User Secrets provides a way to keep local secrets outside the project source files.

For production, consider a dedicated secrets-management service such as Azure Key Vault or an equivalent platform.

You should also implement secret rotation, access restrictions, audit logging, separate secrets for development, staging, and production, and managed identities.

### 9.2 Implement Structured Logging with Serilog

Structured logging makes it easier to investigate application behavior and identify security-related events.

For example, a failed authorization attempt could generate a warning:

```cs title="Program.cs"
_logger.LogWarning(
    "Unauthorized access attempt for employee {EmployeeId}",
    employeeId);
```

Useful security events include:

- Failed login attempts
- Account lockouts
- Permission changes
- Access-denied responses
- Suspicious API activity
- Changes to sensitive records
- Administrative operations

Avoid recording passwords, access tokens, refresh tokens, encryption keys, or unnecessary personal information.

### 9.3 Implement Audit Trails

Application logs and audit trails serve related but different purposes.

Application logs help developers understand system behavior and troubleshoot errors. Audit trails provide a record of security-relevant business activities.

For example, an audit record might contain:

```json
{
  "userId": "user-102",
  "action": "EmployeeRecordUpdated",
  "resourceId": "employee-204",
  "timestamp": "2026-12-08T10:30:00Z",
  "result": "Success"
}
```

A production audit system should also consider:

- Reliable event storage
- Access restrictions
- Retention requirements
- Time synchronization
- Tamper resistance
- Monitoring and alerting

Centralized logging platforms can help security teams identify unusual activity across multiple application instances.

---

## 10. Integrating Security Layers into the ASP.NET Core Middleware Pipeline

So far, we've examined individual security mechanisms. Now we need to combine them into one ASP.NET Core application.

Middleware order matters because each component processes requests and responses at a particular point in the pipeline.

A simplified <VPIcon icon="iconfont icon-csharp"/>`Program.cs` configuration looks like this:

```cs :collapsed-lines title="Program.cs"
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.RateLimiting;
using System.Threading.RateLimiting;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

builder.Services.AddAuthentication(
    JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.Authority =
            "https://identity.example.com";

        options.Audience = "enterprise-api";
    });

builder.Services.AddAuthorization();

builder.Services.AddCors(options =>
{
    options.AddPolicy("EnterprisePolicy", policy =>
    {
        policy.WithOrigins("https://app.example.com")
              .WithMethods("GET", "POST", "PUT", "DELETE")
              .WithHeaders("Content-Type", "Authorization");
    });
});

builder.Services.AddRateLimiter(options =>
{
    options.AddFixedWindowLimiter("api", limiter =>
    {
        limiter.PermitLimit = 100;
        limiter.Window = TimeSpan.FromMinutes(1);
        limiter.QueueLimit = 0;
    });
});

var app = builder.Build();

if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/error");
    app.UseHsts();
}

app.UseHttpsRedirection();

app.UseRouting();

app.UseCors("EnterprisePolicy");

app.UseAuthentication();

app.UseRateLimiter();

app.UseAuthorization();

app.MapControllers()
   .RequireRateLimiting("api");

app.Run();
```

This example combines several important controls:

- HTTPS redirection protects transport
- CORS restricts browser-based cross-origin access
- Authentication identifies the requesting user
- Rate limiting controls incoming traffic
- Authorization evaluates endpoint permissions

But this isn't a complete production-ready configuration.

Additional components must be registered and configured for the application's actual requirements, including database services, Identity, validation, anti-forgery, exception handling, security headers, audit logging, and trusted forwarded headers.

Also, cookie-authenticated state-changing endpoints need their own anti-forgery enforcement. The example above uses JWT bearer authentication and doesn't demonstrate that separate requirement.

The important principle is to understand each middleware component's responsibility and place it appropriately in the request pipeline.

---

## 11. Security Testing: Verify That the Architecture Works

Implementing security controls doesn't guarantee that they work correctly. Every layer should be tested to identify configuration mistakes, missing authorization checks, and unexpected application behavior.

For our employee management API, we can use Postman, Swagger, OWASP ZAP, and automated tests.

### 11.1 Test Authentication

Start by testing protected endpoints without providing an access token.

::: tip For example:

`GET /api/employees`

Expected response:

`HTTP/1.1 401 Unauthorized`

You can repeat the test using an invalid JWT, an expired JWT, a token with an incorrect issuer, a token with an incorrect audience, and a valid token issued by the trusted identity provider.

Only properly validated tokens should authenticate successfully.

:::

### 11.2 Test Authorization

Next, verify that authenticated users can't perform operations outside their permissions.

Consider these scenarios:

| **Test scenario** | **Expected result** |
| Employee accesses administrator endpoint | 403 Forbidden |
| Manager accesses an unrelated department's record | 403 or concealed 404 |
| Administrator accesses an authorized employee record | 200 OK |
| Unauthenticated user accesses a protected endpoint | 401 Unauthorized |

A particularly important test is changing an employee ID in the request URL.

::: tip For example:

`GET /api/employees/102`

Change the identifier to:

`GET /api/employees/103`

The application should verify resource ownership or permissions before returning the record.

:::

### 11.3 Test Input Validation and Injection

Submit different types of invalid input to the employee creation endpoint.

Test cases should include:

- Empty employee names
- Invalid email addresses
- Negative age values
- Oversized strings
- Unexpected JSON types
- SQL injection payloads
- Malformed JSON requests

The application should reject invalid requests without exposing database errors, stack traces, or internal configuration details.

### 11.4 Test Rate Limiting

Send repeated requests to an endpoint configured with a rate-limiting policy.

Once the request limit is exceeded, the API should return:

`HTTP/1.1 429 Too Many Requests`

Also verify that rate limiting doesn't accidentally block legitimate users or essential business operations.

### 11.5 Use Automated Security Testing Tools

Several tools can help identify vulnerabilities during development and deployment.

| **Tool** | **Testing purpose** |
| :--- | :--- |
| OWASP ZAP | Dynamic application security testing |
| SonarQube | Static code analysis |
| NuGet Audit | Dependency vulnerability detection |
| Docker Scout or equivalent | Container image vulnerability analysis |
| Postman | API authentication and authorization testing |

Automated tools are useful for finding common weaknesses, but they can't prove that complex business authorization rules are correct.

Manual security reviews and application-specific integration tests remain important.

---

## 12. When NOT to Use a Multi-Layered Security Architecture

A multi-layered security architecture provides important benefits, but implementing every available security technology in every application isn't necessarily a good engineering decision.

Security controls introduce configuration, maintenance, infrastructure, and operational costs. The architecture should match the application's risk profile and business requirements.

### 12.1 Small Applications with Minimal Security Requirements

A small internal application with a limited number of users and no highly sensitive information may not require a complicated security infrastructure.

### 12.2 Don't Introduce Microservices Just for Security

Microservices can provide useful isolation and independent deployment capabilities, but they aren't automatically more secure than a well-designed monolithic application.

### 12.3 Avoid Building Custom Authentication Mechanisms

Developers should generally avoid implementing their own password hashing, cryptographic token generation, refresh-token lifecycle, and authentication protocols.

Established frameworks and identity providers already provide tested functionality for these requirements.

Use ASP.NET Core Identity or a suitable standards-based identity provider rather than developing a custom authentication system without a compelling reason.

### 12.4 Don't Use JWT for Every Application

JWT is useful for many API authentication scenarios, but it's not the default solution for every application.

A traditional server-rendered ASP.NET Core application may work better with secure authentication cookies.

Similarly, browser applications need careful consideration of token storage, refresh mechanisms, and CSRF protection.

Choose the authentication approach according to the client architecture and security requirements.

### 12.5 Avoid Excessive Security Middleware

Adding multiple middleware components without understanding their responsibilities can introduce configuration errors and unnecessary complexity.

For example, multiple overlapping request-validation mechanisms may increase maintenance costs without addressing additional threats.

---

## Conclusion

Building a secure enterprise web application requires more than enabling authentication or adding a few middleware components. You'll need to consider security throughout the application lifecycle, from incoming network requests to database operations and production monitoring.

ASP.NET Core provides a strong foundation for implementing defense in depth through authentication, authorization policies, rate limiting, data protection, and other built-in capabilities. But you'll have to configure these features according to the application's actual security requirements.

The most important lesson is that each security layer addresses a different category of risk. HTTPS protects communication, authentication verifies identities, authorization controls access, validation handles untrusted input, and database security protects stored information. Logging and monitoring help organizations identify and investigate suspicious behavior.

For enterprise applications, resource-based authorization and tenant isolation deserve particular attention because a valid user account should never automatically grant access to every record in the system.

A practical security architecture doesn't need to be unnecessarily complicated. Start with the threats that matter most, apply appropriate controls at the correct boundaries, and continuously test whether those controls work as expected.

The objective is to make security part of the application's architecture from the beginning rather than treating it as an additional feature after development.

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "Build a Multi-Layered Security Architecture for Enterprise Web Apps Using ASP.NET Core",
  "desc": "In this article, you'll learn how to build a secure enterprise web application using ASP.NET Core with authentication, authorization, input validation, database security, and monitoring. I'll explain ",
  "link": "https://chanhi2000.github.io/bookshelf/freecodecamp.org/multi-layered-security-in-aspnet-core.html",
  "logo": "https://cdn.freecodecamp.org/universal/favicons/favicon.ico",
  "background": "rgba(10,10,35,0.2)"
}
```
