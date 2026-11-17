---
lang: en-US
title: "How Phishing Attacks Actually Work (And How Developers Can Spot Them)"
description: "Article(s) > How Phishing Attacks Actually Work (And How Developers Can Spot Them)"
icon: fas fa-shield-halved
category:
  - DevOps
  - Security
  - JavaScript
  - Article(s)
tag:
  - blog
  - freecodecamp.org
  - devops
  - sec
  - security
  - js
  - javascript
head:
  - - meta:
    - property: og:title
      content: "Article(s) > How Phishing Attacks Actually Work (And How Developers Can Spot Them)"
    - property: og:description
      content: "How Phishing Attacks Actually Work (And How Developers Can Spot Them)"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/freecodecamp.org/how-phishing-attacks-work.html
prev: /devops/security/articles/README.md
date: 2026-11-25
isOriginal: false
author:
  - name: Reetain Raina
    url: https://freecodecamp.org/news/author/reetain/
cover: https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/cb02608a-4ac9-48f2-8d81-5c5684ab9892.png
---

# {{ $frontmatter.title }} 관련

```component VPCard
{
  "title": "Security > Article(s)",
  "desc": "Article(s)",
  "link": "/devops/security/articles/README.md",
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
  name="How Phishing Attacks Actually Work (And How Developers Can Spot Them)"
  desc="Phishing attacks are getting harder to recognize. And no, it isn't just because hackers have become better at hiding spelling mistakes. Some phishing emails now look almost identical to genuine securi"
  url="https://freecodecamp.org/news/how-phishing-attacks-work"
  logo="https://cdn.freecodecamp.org/universal/favicons/favicon.ico"
  preview="https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/cb02608a-4ac9-48f2-8d81-5c5684ab9892.png"/>

Phishing attacks are getting harder to recognize. And no, it isn't just because hackers have become better at hiding spelling mistakes. Some phishing emails now look almost identical to genuine security alerts, complete with familiar company logos, professional language, and links that take you to websites that look exactly like the real thing.

You might think you're logging into your GitHub account to fix a security issue, when you're actually giving your login details to someone else. That's not exactly the kind of account activity you want.

The interesting part is that attackers don't always need to find a weakness in an application's code. Sometimes, convincing a person to share their password is all it takes. This is where social engineering comes in, combining human behaviour with technical tricks to steal sensitive information.

In this article, we'll break down how phishing attacks actually work and look at the different techniques attackers use. We'll also understand how developers can spot suspicious URLs, inspect email authentication, and protect their applications from credential theft. Then we'll look at what happens behind a fake login page and why even that little HTTPS padlock isn't a guarantee that a website is safe.

---

## What Is a Phishing Attack and Why Does It Work?

Phishing is fundamentally a psychological exploit wrapped in a technological delivery system. Before looking at the code and infrastructure involved, you need to understand the human elements that make these attacks so consistently successful.

### Phishing Is More About Human Behavior Than Hacking

At its core, phishing is a form of social engineering. Attackers impersonate trusted people, companies, or services to manipulate their targets. Their primary objective is usually to steal login credentials, harvest financial information or gain initial access to restricted systems.

Rather than searching for a vulnerability in a firewall, the attacker searches for a vulnerability in human judgment. They manufacture situations designed to bypass critical thinking, relying on specific emotional triggers to influence the victim's decisions.

### Why People Fall for Phishing Messages

The science behind why intelligent people fall for these scams comes down to cognitive load and neurobiology. When a person reads a message demanding immediate action, the brain's amygdala, responsible for processing fear and urgency, often overrides the prefrontal cortex, which handles logical analysis.

Attackers weaponize this biological response using several common triggers. They create urgency by claiming an account will be suspended if the user doesn't act immediately. They leverage fear by suggesting someone has already compromised the victim's data. They project authority by spoofing emails from a manager or an IT administrator. Alternatively, they spark curiosity by vaguely mentioning the victim in a shared document.

Technical knowledge doesn't automatically make someone immune to this kind of psychological manipulation. The [<VPIcon icon="fas fa-globe"/>Verizon 2025 Data Breach Investigations Report](https://verizon.com/business/resources/reports/dbir/) consistently demonstrates that the human element, including social engineering and credential abuse, remains a primary catalyst in the vast majority of security breaches. When a developer is tired, distracted or managing a high cognitive load, a well-crafted fake alert can easily slip past their regular defenses.

---

## How Phishing Attacks Actually Work: A Step-by-Step Breakdown

To truly understand the threat, developers need to see the lifecycle of an attack. Consider a fictional, yet highly realistic, phishing campaign targeting a developer's GitHub account.

### Step 1: The Attacker Chooses a Target

Attackers rarely send emails completely at random when targeting high-value infrastructure. They actively identify potential victims by scraping public information. A developer with a public GitHub profile, an active LinkedIn presence, and a personal portfolio website is an ideal target.

The attacker compiles this publicly available data to understand what tools the developer uses, which repositories they contribute to, and what their primary email address is. This reconnaissance phase ensures the eventual payload is contextually relevant and highly believable.

### Step 2: The Attacker Creates a Convincing Message

Using the gathered intelligence, the attacker crafts an email impersonating a trusted service. The developer receives an email claiming their GitHub account has been flagged for suspicious activity originating from an unknown IP address. To make the illusion complete, the attacker flawlessly imitates GitHub's branding, layout, typography, and terminology.

The email contains a prominent call-to-action button urging the developer to "Verify Account Activity." Because the message aligns with standard security alert protocols, the developer's initial suspicion is naturally lowered.

### Step 3: The Victim Clicks a Fake Link

When the developer clicks the verification button, they're directed to a fraudulent website. This is where domain manipulation comes into play. The attacker will use lookalike domains, subtle misspellings, or misleading subdomains to disguise the destination.

For instance, the URL might read [<VPIcon icon="iconfont icon-github"/>github.com](http://github.com).example-login.test. While the word "github" is present, the actual domain being accessed is example-login.test. Attackers also exploit URL redirects or utilize homograph attacks, where Cyrillic or unexpected Unicode characters replace standard Latin letters to create visually identical, yet fundamentally different, URLs.

### Step 4: The Fake Website Collects Information

When they land on the fake website, the victim encounters a perfect clone of the legitimate login screen. When the developer enters their username and password, the browser doesn't send this data to GitHub's authentication servers. Instead, the fake login form executes a script that packages the credentials and transmits them directly to an attacker-controlled server.

According to comprehensive analysis in the Google Research paper [<VPIcon icon="fa-brands fa-google"/>Data Breaches, Phishing or Malware? Understanding the Risks of Stolen Credentials](https://research.google/pubs/data-breaches-phishing-or-malware-understanding-the-risks-of-stolen-credentials/), stolen credentials are often tested or sold within hours, if not minutes, of being harvested.

### Step 5: The Attacker Uses the Stolen Credentials

Once the attacker possesses the compromised credentials, the fallout is immediate. They use the stolen username and password to log into the real GitHub platform. From there, they can access private repositories, inject malicious code into production branches, or extract exposed API keys and environment secrets.

Also, because password reuse is incredibly common, the attacker will likely test these same credentials against the developer's email, cloud hosting provider and internal company portals, exponentially increasing the effect of a single mistaken click.

---

## The Different Types of Phishing Attacks Developers Should Know

While the GitHub scenario illustrates a standard attack, threat actors utilize several variations depending on their goals and resources. Understanding these variations helps in identifying the specific vector being used.

### Email Phishing

This is the traditional approach involving fake emails distributed to a large number of recipients. These campaigns cast a wide net, impersonating ubiquitous services like banks, package delivery companies, or software platforms, hoping a small percentage of recipients will engage with the malicious links.

### Spear Phishing

Unlike mass email campaigns, spear phishing is a highly targeted attack designed for a specific individual or organization. Attackers leverage detailed information about a person's job role, current projects, colleagues, or preferred software tools to make the message incredibly believable.

A spear-phishing email might reference a specific Jira ticket or a recent deployment, making it nearly indistinguishable from legitimate internal communication.

### Clone Phishing

In a clone phishing attack, the adversary intercepts or acquires a legitimate email that was previously delivered. They create an exact replica of this email but replace the original safe links or attachments with malicious ones. Because the recipient recognizes the context and the sender of the original conversation, they are highly likely to trust the cloned version.

### Smishing and Vishing

Phishing isn't confined to the inbox. Smishing involves sending malicious links or urgent alerts through SMS text messages. Vishing relies on voice calls, where the attacker uses social engineering over the phone, often utilizing AI voice-cloning technology to extract passwords or multi-factor authentication codes directly from the victim.

### Business Email Compromise (BEC)

BEC is a sophisticated financial attack where threat actors impersonate executives, managers, or vendors. The goal is rarely to steal a password. Instead, they trick employees into authorizing fraudulent wire transfers, modifying payroll details, or sharing sensitive corporate data.

The [<VPIcon icon="fas fa-globe"/>APWG Phishing Activity Trends Report](https://docs.apwg.org/) routinely highlights BEC as one of the most financially devastating forms of social engineering targeting modern enterprises.

---

## How Developers Can Spot a Phishing Attack

Moving beyond general security awareness, developers have the technical literacy to inspect the underlying mechanics of a suspicious message. Identifying phishing requires analyzing the structural components of web traffic and email protocols.

### Inspect the URL Before Trusting the Website

The most reliable way to identify a fraudulent website is by dissecting its URL. Attackers rely on the fact that most users only glance at the address bar. Developers should look for lookalike domains, unexpected subdomains, and URL shorteners designed to hide the final destination.

It's crucial to identify the actual root domain serving the page. For example, [github.com/login](https://github.com/login) is the legitimate endpoint. In contrast, `https://github-login.example.com` and `https://github.com.example.net/login` both resolve to attacker-controlled domains, regardless of the presence of the word "github."

Studies analyzing automated detection systems, such as research on [<VPIcon icon="iconfont icon-arxiv"/>Evaluating the Robustness of Phishing Web Page Detection Models](https://arxiv.org/html/2103.01168), emphasize that analyzing lexical features and domain registration anomalies remains one of the most effective ways to identify malicious infrastructure.

### Check the Email Headers and Sender Information

Display names in email clients are easily forged, but email headers reveal the actual routing path. Developers should inspect the From, Reply-To, and Return-Path addresses for discrepancies.

More importantly, checking the authentication headers provides important insight. SPF (Sender Policy Framework) verifies that the sending server is authorized by the domain owner. DKIM (DomainKeys Identified Mail) uses cryptographic signatures to ensure the email content has not been altered in transit. DMARC (Domain-based Message Authentication, Reporting and Conformance) ties SPF and DKIM together, dictating how receivers should handle emails that fail these checks.

While passing these checks doesn't guarantee absolute safety, failing them is a massive red flag.

### Look for Suspicious Login Behavior

Context is just as important as the technical indicators. Developers should constantly question unexpected authentication prompts.

If you receive a password reset notification you didn't request or a multi-factor authentication (MFA) approval prompt for a session you didn't initiate, an attacker is likely testing your credentials.

Similarly, any service demanding that you manually share API keys, session tokens, or passwords through a chat interface or email should be immediately classified as hostile.

### Examine Links and Attachments Carefully

Malicious payloads are frequently hidden within attachments. Unexpected executable files are obvious threats, but unusual document attachments, such as PDFs or Office files containing embedded macros, are equally dangerous. Links should always match the contextual premise of the message.

It's important to emphasize that spelling mistakes and grammatical errors are no longer a reliable metric for identifying phishing. With the advent of generative AI, modern phishing emails are often impeccably written and flawlessly formatted.

---

## A Developer's Perspective: What Happens Behind a Phishing Login Page?

To fully grasp the danger, it helps to look at the attack from an architectural perspective. The difference between a legitimate authentication flow and a credential harvesting operation comes down to data destination.

### Understanding a Normal Login Request

When a user logs into a legitimate modern web application, the frontend collects the input and transmits it via an asynchronous HTTP request. A simplified example looks like this:

```js
async function login(email, password) {
  const response = await fetch("/api/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      email,
      password
    })
  });

  return response.json();
}
```

In this legitimate flow, the browser sends the POST request to the official backend API. The server validates the credentials against a securely hashed database entry, generates a session token or cookie, and responds with an authentication success result.

---

## What Makes a Phishing Login Page Different?

A phishing page entirely bypasses this established backend. While the HTML and CSS create a familiar visual interface, the underlying JavaScript is fundamentally different. Instead of sending the payload to /api/login on the official domain, the script submits the entered information to an external, attacker-controlled endpoint. The user interacts with the fake interface and the POST request quietly ships their plaintext credentials to a remote database.

After the data is stolen, the script typically redirects the victim to the real website's legitimate login page, leaving them confused but unaware that a theft just occurred.

### Why HTTPS Does Not Make a Phishing Website Safe

There's a persistent misconception that the padlock icon in the browser address bar signifies that a website is trustworthy. This is technologically false. HTTPS simply means the communication channel between the browser and the web server is secure. Just because a website uses encryption, much like how an [<VPIcon icon="fas fa-globe"/>encrypted email like Proton Mail](https://proton.me/mail) protects your personal messages from outside snooping during transit, it doesn't verify the actual identity of the person operating the server on the other end.

Attackers can easily and freely obtain valid TLS certificates for their malicious domains. Ultimately, a phishing site equipped with HTTPS simply ensures that your credentials are stolen securely, preventing third-party eavesdroppers on the network from intercepting the data before the phisher receives it.

---

## How Developers Can Protect Their Applications From Phishing Attacks

Identifying phishing as an end-user is only half the battle. Developers are uniquely positioned to architect systems that mitigate the impact of phishing attacks against their own user base.

### Implement Multi-Factor Authentication (MFA)

Passwords alone are an insufficient defense against credential harvesting. Implementing MFA adds a distinct verification layer.

But not all MFA is created equal. SMS-based codes can be intercepted and simple push notifications are vulnerable to "MFA fatigue" attacks, where adversaries spam the user until they accidentally approve a request.

Developers should prioritize phishing-resistant authentication methods, such as hardware security keys (like YubiKeys) or WebAuthn/Passkey implementations, which cryptographically bind the authentication attempt to the legitimate domain, making stolen passwords useless.

### Use Secure Authentication Practices

Application security fundamentally requires robust backend practices. Passwords must never be stored in plain text they must be hashed using strong, salted algorithms like bcrypt or Argon2. Developers should implement aggressive rate limiting on login endpoints to prevent credential stuffing attacks using previously phished password lists. Also, session management should be ironclad, utilizing HttpOnly and Secure flags on cookies to prevent cross-site scripting (XSS) from exposing authentication tokens.

### Validate Redirects and External URLs

Improperly configured redirect mechanisms often inadvertently assist phishing campaigns. If a web application uses unvalidated input to determine where to send a user after login (an "open redirect" vulnerability), attackers can craft a link to the legitimate site that automatically forwards the user to a malicious clone.

Developers should strictly validate redirect destinations against an internal allowlist, especially during authentication and password reset workflows.

### Configure Email Authentication

To prevent attackers from easily spoofing the application's official email domain, developers and operations teams should configure DNS-based email authentication. Implementing SPF, DKIM, and DMARC creates a verifiable chain of trust.

As outlined in the [<VPIcon icon="fas fa-globe"/>NIST Phishing Guidance](https://csrc.nist.gov/publications/detail/sp/800-177/rev-1/final), these protocols are essential for reducing domain spoofing. While they won't stop an attacker from registering a lookalike domain, they will stop them from sending emails that appear to originate exactly from your actual company servers.

---

## What Should You Do If You Accidentally Click a Phishing Link?

Even the most vigilant developers can make a mistake during a stressful deployment or a chaotic workday. Knowing what your incident response plan is and how to execute it right away is crucial for containment.

### If You Only Clicked the Link

If you click a suspicious link but immediately recognize the threat before entering any data, close the browser tab immediately. Don't interact with the page, avoid downloading any files, and certainly don't accept any browser permission requests.

The [Canadian Centre for Cyber Security](https://cyber.gc.ca/en/guidance/dont-take-bait-recognize-and-avoid-phishing-attacks) notes that simply clicking a link doesn't automatically mean your machine is infected, provided your browser and operating system are fully updated. But if a file automatically downloaded or executed, you should disconnect from the network and follow your organization's formal incident response procedure.

### If You Entered Your Credentials

If you typed your password and hit submit, assume the credentials are compromised instantly. Navigate directly to the official website by typing the URL yourself and change your password immediately.

If the application allows it, manually revoke all active sessions. Review your recent login history for unrecognized IP addresses. If you haven't already, enable a phishing-resistant MFA method. And if you reused that exact password on any other service, you'll need change it on those platforms as well.

### Report the Phishing Attempt

Reporting is a critical community defense mechanism. Notify your internal security or IT team immediately so they can investigate the domain, block the malicious IP addresses at the firewall, and alert other employees who may have received the same message. Ignoring the mistake only gives the attacker more time to exploit the access they just gained.

---

## Final Thoughts

Phishing is a reminder that breaking into an account doesn't always require breaking into its code. Sometimes, all it takes is a convincing email, a familiar-looking login page, and a moment when someone isn't paying enough attention.

That's what makes these attacks interesting from a security perspective. They target both the technology we build and the people who use it. Developers can make authentication stronger, protect sensitive data, and close security gaps, but they also need to understand how attackers exploit human behaviour. Because at the end of the day, a secure application keeps hackers out and also doesn't make things easy for them when someone accidentally lets them in.

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "How Phishing Attacks Actually Work (And How Developers Can Spot Them)",
  "desc": "Phishing attacks are getting harder to recognize. And no, it isn't just because hackers have become better at hiding spelling mistakes. Some phishing emails now look almost identical to genuine securi",
  "link": "https://chanhi2000.github.io/bookshelf/freecodecamp.org/how-phishing-attacks-work.html",
  "logo": "https://cdn.freecodecamp.org/universal/favicons/favicon.ico",
  "background": "rgba(10,10,35,0.2)"
}
```
