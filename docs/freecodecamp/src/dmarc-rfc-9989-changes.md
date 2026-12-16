---
lang: en-US
title: "What Changed in DMARC in 2026? How to Update Your Records for RFC 9989"
description: "Article(s) > What Changed in DMARC in 2026? How to Update Your Records for RFC 9989"
icon: fas fa-shield-halved
category:
  - Node.js
  - DevOps
  - Security
  - Article(s)
tag:
  - blog
  - freecodecamp.org
  - node
  - nodejs
  - node-js
  - devops
  - sec
  - security
head:
  - - meta:
    - property: og:title
      content: "Article(s) > What Changed in DMARC in 2026? How to Update Your Records for RFC 9989"
    - property: og:description
      content: "What Changed in DMARC in 2026? How to Update Your Records for RFC 9989"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/freecodecamp.org/dmarc-rfc-9989-changes.html
prev: /programming/js-node/articles/README.md
date: 2026-12-07
isOriginal: false
author:
  - name: Furqan Ashraf
    url: https://freecodecamp.org/news/author/jfreaks/
cover: https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/35108b2f-fd6f-4ec5-bdd6-e4b8478af772.png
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
  "title": "Security > Article(s)",
  "desc": "Article(s)",
  "link": "/devops/security/articles/README.md",
  "logo": "/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

[[toc]]

---

<SiteInfo
  name="What Changed in DMARC in 2026? How to Update Your Records for RFC 9989"
  desc="If you own a domain that sends email, whether it's for a company, an app that sends password resets and receipts, or a personal website, DMARC is one way to keep email that pretends to come from your "
  url="https://freecodecamp.org/news/dmarc-rfc-9989-changes"
  logo="https://cdn.freecodecamp.org/universal/favicons/favicon.ico"
  preview="https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/35108b2f-fd6f-4ec5-bdd6-e4b8478af772.png"/>

If you own a domain that sends email, whether it's for a company, an app that sends password resets and receipts, or a personal website, DMARC is one way to keep email that pretends to come from your domain out of people's inboxes.

DMARC, short for Domain-based Message Authentication, Reporting, and Conformance, lets you tell the servers that receive email what to do with a message that claims to be from your domain but can't prove it. It also affects whether your own email gets delivered, since Gmail, Yahoo, and [<VPIcon icon="fa-brands fa-microsoft"/>Outlook.com](http://Outlook.com) now require a DMARC record from anyone who sends them large amounts of email.

DMARC is defined in an RFC (Request for Comments), which is the name for the documents that describe how internet protocols like email work. Since 2015, DMARC has been defined by RFC 7489. In May 2026, that was replaced by a new version, [<VPIcon icon="fas fa-globe"/>RFC 9989](https://rfc-editor.org/rfc/rfc9989.html).

While the new version was still a draft, people called it DMARCbis (the suffix "bis" is often used for revised versions of internet standards), so if you've come across that name, it's the same thing.

I'll save you some worry before we go any further: your existing DMARC record won't stop working. A DMARC record is made up of settings called tags, which I'll explain properly below. RFC 9989 removes a few of the old tags and adds some new ones, and a server that follows the new spec simply ignores any tag it doesn't recognize. This means it can still read an older record without errors.

There's one case where ignoring a tag does cause problems, though. One of the removed tags is `pct`, which lets you apply your policy to only a percentage of your email while you roll it out. A server that ignores `pct` applies your policy to every message that fails the check, so a careful 25% rollout can quickly turn into a 100% rollout without you changing anything. More on that below

In this tutorial, I'll start with a quick explanation of how DMARC records work. Then I'll walk you through the `pct` problem and how to fix it, and go over the three new tags RFC 9989 adds and which of them you actually need. Finally, I'll show you how I check who's sending email as my domain, using a real report I got from Google.

::: note Prerequisites

To follow along, you'll need:

- Access to your domain's DNS settings, wherever they're managed (your domain registrar, Cloudflare, AWS Route 53, and so on). You should be comfortable viewing and editing a TXT record there.
- A rough idea of what SPF and DKIM are. They're the two email authentication methods DMARC is built on. If you've only heard the terms, that's fine, because I'll explain both briefly in the next section.
- A terminal, so you can look up your current DMARC record with one command.
- Node.js 18 or newer, if you want to run the script near the end that checks your DMARC reports. The script is optional, and you can follow the rest of the tutorial without it.

You don't need an existing DMARC record. If you have one, you can check it against each change as we go, and if you don't, the examples will help you write your first one.

:::

---

## How DMARC Works

Before we get into what changed, let's go over how DMARC works and the terms I'll use throughout this tutorial.

The From address on an email can say anything, because nothing in the basic email protocol stops a stranger from sending a message as `billing@example.com` even if they have nothing to do with `example.com`. SPF and DKIM give the receiving server a way to check whether a message really came from the domain it claims to be from:

- SPF lets you publish a list, in DNS, of the servers that are allowed to send email for your domain.
- DKIM lets your email service add a digital signature to each message. The receiving server checks that signature against a public key you publish in DNS.

DMARC builds on these two. A message passes DMARC if it passes SPF or DKIM, and the domain that passed matches the domain in the From address. That matching requirement is called alignment. If neither SPF nor DKIM passes with an aligned domain, the message fails DMARC, and DMARC lets you tell receiving servers what to do with it.

You publish those instructions as a TXT record in DNS, at `_dmarc` followed by your domain name. For `example.com`, that's `_dmarc.example.com`.

A typical record looks like this:

```plaintext
v=DMARC1; p=quarantine; rua=mailto:dmarc@example.com
```

The record is made up of tags. Each tag is a short name, an equals sign, and a value, and the tags are separated by semicolons. In this record:

- `v=DMARC1` marks this as a DMARC record. Every DMARC record starts with it.
- `p=quarantine` is the policy, which tells receiving servers what to do with email that fails DMARC. There are three options: `none` means deliver it normally and just report it, `quarantine` means treat it as suspicious (which usually means putting it in the spam folder), and `reject` means refuse it.
- `rua=mailto:dmarc@example.com` is the address where you want reports sent.

A few other tags come up later. `sp` sets a separate policy for your subdomains, such as `news.example.com`, and if you leave it out, subdomains get the same policy as `p`. `adkim` and `aspf` control how strictly alignment is checked, which I'll come back to in the section on the tree walk.

The servers that check your email against this record are called receivers. A receiver is the email server that accepts a message on behalf of the person it was sent to. When you email someone with a Gmail address, for example, Google's email servers are the receiver. They look up your DMARC record, run the SPF and DKIM checks, and decide what to do with the message based on your policy. I'll also use the term mailbox provider for companies like Google, Microsoft, and Yahoo that run these servers for millions of people.

Most large receivers also send a summary of what they've seen, usually once a day, to the address in your `rua` tag. This is called an aggregate report. It's an XML file, usually compressed, that lists each IP address that sent email using your domain to that receiver, how many messages came from it, and whether they passed SPF, DKIM, and DMARC. We'll use one of these reports at the end of the tutorial.

To see the DMARC record your domain has right now, run this command, replacing `example.com` with your own domain:

```sh
dig TXT _dmarc.example.com +short
```

On Windows, use `nslookup -type=TXT _dmarc.example.com` instead. Keep the output handy, because the next few sections will show you what to change in it.

---

## What Changed in RFC 9989

![Summary of five changes in RFC 9989: pct is removed and t=y now handles policy testing; np is a new policy for subdomains that don't exist; psd adds DNS lookups that replace the Public Suffix List; rf and ri are removed and new receivers ignore them; and aggregate reports have a new format in RFC 9990. A banner notes that existing records keep working because receivers ignore tags they don't recognize.](https://cdn.hashnode.com/uploads/covers/68a30da5ed6e911eb30f473b/3e0a7a8e-ea77-49ec-a6ef-074e2b75140f.png)

The basic idea of DMARC hasn't changed in RFC 9989. These are the changes that affect the record you publish:

- The `pct` tag has been removed, and a new `t` tag replaces it for testing a policy.
- A new `np` tag lets you set a policy for subdomains that don't exist.
- A new `psd` tag lets the organizations that run domain suffixes like `.co.uk` publish policies for them. It comes with a new way for receivers to work out where your organization's domain begins, called the tree walk.
- The `rf` and `ri` tags have been removed. They set the format of failure reports and how often aggregate reports were sent, and receivers on the new spec ignore them.
- Aggregate reports have an updated format, defined in a companion document, [RFC 9990](https://rfc-editor.org/rfc/rfc9990.html).

The rest of this tutorial goes through these changes one at a time, starting with `pct`, since it's the one that can affect your email without you doing anything.

---

## The `pct` Problem

The `pct` tag, short for "percentage", tells receivers to apply your policy to only part of the email that fails DMARC, and to give the rest the next softer treatment. People use it to tighten their policy gradually.

For example, if you're moving from `p=none` to `p=quarantine` but aren't completely sure every service that sends email for you is set up correctly, you can start with `pct=25`, watch your reports for problems, and raise the number over the course of a few weeks.

A record for a domain partway through that kind of rollout looks like this:

```plaintext
v=DMARC1; p=quarantine; pct=25; rua=mailto:dmarc@example.com
```

This record asks receivers to quarantine 25% of the email that fails DMARC and to deliver the other 75% normally, as if the policy were `none`.

RFC 9989 removes `pct` because receivers didn't apply it consistently. To honor a value like 25, each receiver has to pick a random sample of the failing messages, and different receivers went about that in different ways. So `pct=25` didn't reliably mean that a quarter of your failing email would be quarantined.

The only values that behaved the same everywhere were the two extremes: `pct=100` (the default), which applies the policy to all failing email, and `pct=0`, which gives all of it the softer treatment.

Removing the tag would be fine on its own. The problem comes from the rule I mentioned in the introduction, that a receiver ignores any tag it doesn't recognize. A receiver that has moved to RFC 9989 no longer knows `pct`, so it reads the record above as plain `p=quarantine` and quarantines every failing message, not just a quarter of them.

A receiver that's still on RFC 7489 keeps honoring the 25%. So the same record gets different results depending on which receiver your email goes to:

| Receiver follows | What it does with `pct=25` | Failing email quarantined |
| --- | --- | --- |
| RFC 7489 (old spec) | Applies the policy to a random 25% sample | About 25% |
| RFC 9989 (new spec) | Ignores the tag | All of it |

There's also no single date when receivers switch over. Each one, from Gmail and Outlook down to small company mail servers, updates its DMARC software on its own schedule.

So over the coming months, more and more of your failing email will get your full policy, even though your DNS record stays exactly the same. If your record has `p=reject` with a low `pct`, that could mean that legitimate email from a service that isn't set up correctly gets rejected outright.

What you should do about it depends on why `pct` is in your record:

- If you added it as a precaution and your reports haven't shown any failing legitimate senders for a while, you can simply delete it. Receivers on the new spec are already applying your policy to all failing email, so removing the tag just makes the old receivers do the same.
- If you still have legitimate senders that fail DMARC, you'll need a way to keep the policy soft while you fix them. That's what the new `t` tag is for, and it's covered in the next section.

---

## Testing a Policy With `t=y`

Rolling out a stricter DMARC policy can be nerve-wracking, because it's hard to be sure you've found every service that sends email for your domain. Maybe your marketing team signed up for a newsletter tool last year, or your help desk software sends replies from `support@example.com`, and nobody set up DKIM for it. If you move to `quarantine` or `reject` before those are fixed, their legitimate emails start going to spam or bouncing.

That's the situation `pct` was meant to help with, and RFC 9989 replaces it with a new tag, `t` (short for "testing"), that does the same job.

Setting `t=y` tells receivers that you're still testing your policy, and asks them to treat failing email one step more gently than your record says:

- `p=quarantine; t=y` is treated as `p=none`, so failing email is delivered normally and only shows up in your reports.
- `p=reject; t=y` is treated as `p=quarantine`, so failing email goes to spam instead of being refused.

`t=y` has no effect when your policy is `p=none`, because there's nothing gentler below it. And unlike `pct`, there's no percentage to choose. Testing mode is either on (`t=y`) or off (`t=n`, which is also what you get if you leave the tag out).

If that sounds familiar, it's because `t=y` does the same thing `pct=0` did under the old spec. Both tell receivers to apply the next policy down for now, even though you've published a stricter one. Once your reports show that all your legitimate senders pass, you remove `t=y` and the full policy takes effect.

The tricky part is the transition period. Receivers that are still on the old spec have never heard of `t`, so they ignore it, the same way new receivers ignore `pct`, and they apply your full policy. You can't control which kind of receiver your email reaches, and both kinds will be around for a while, so I recommend publishing both tags together for now:

```plaintext
v=DMARC1; p=quarantine; pct=0; t=y; rua=mailto:dmarc@example.com
```

This is how each kind of receiver reads that record:

- A receiver on the old spec understands `pct=0` and ignores `t=y`. `pct=0` tells it to apply the next policy down to all failing email, so it treats your policy as `none`.
- A receiver on the new spec ignores `pct=0` and understands `t=y`, which tells it to do the same thing.

Either way, failing email gets the softer treatment. The record looks a little strange with two tags that seem to say the same thing, but it works because each receiver only acts on the tag it recognizes.

Your aggregate reports will tell you when you can drop `pct=0`. The updated report format in [<VPIcon icon="fas fa-globe"/>RFC 9990](https://rfc-editor.org/rfc/rfc9990.html) includes a field called `discovery_method`, which shows how the receiver looked up your DMARC record. A value of `treewalk` means the receiver is following the new spec (I'll explain the tree walk in the psd section below).

Once nearly all of your reports show `treewalk`, the old receivers are mostly gone, and you can remove `pct=0` and keep just `t=y` until you're ready to leave testing mode.

---

## `np`: The New Tag You Should Add

The `np` tag sets a policy for subdomains that don't exist. That might sound like a strange thing to need, so let me give you an example.

Say you own `example.com` and you've never created `billing.example.com`, so there's nothing for it in DNS. That doesn't stop anyone from sending email with `accounts@billing.example.com` as the From address, and to the person who receives it, it looks like it came from your company.

Under the old spec, email from a made-up subdomain like that got your `sp` policy, or your `p` policy if you didn't set `sp`. That was a problem if you had to keep `sp` loose for one of your real subdomains. For example, maybe `news.example.com` is used by a newsletter tool you haven't finished setting up, so you keep `sp=none` to stop its emails from being quarantined.

The side effect is that every invented subdomain gets `none` as well, so DMARC won't stop email from any of them, no matter who sent it.

`np` lets you handle those two cases separately:

```plaintext
v=DMARC1; p=reject; sp=none; np=reject; rua=mailto:dmarc@example.com
```

With this record, real subdomains that don't have their own DMARC record, like `news.example.com`, still get `none`, so the newsletter keeps going out while you finish setting it up. Subdomains that don't exist in DNS at all get `reject`.

I'd add `np=reject` as soon as your main policy (`p`) is at `quarantine` or `reject`. Receivers on the old spec will just ignore it, so there's no downside to adding it early.

There's one thing to check before you do, though. Nothing requires a subdomain to exist in DNS before you use it in a From address, so it's possible to send email from a subdomain that has nothing in DNS at all. Receivers will treat a subdomain like that as non-existent too, and `np=reject` will cause its email to be rejected. So make sure every subdomain you send email from has at least one DNS record before you turn `np=reject` on.

---

## `psd` and the Tree Walk

The third new tag is `psd`, and most people can safely ignore it. It's meant for registries, the organizations that run domain suffixes like `.co.uk` or `.com.au`, so they can publish DMARC policies for those suffixes. I'm only bringing it up because of the bigger change that came with it, which is how a receiver works out where your organization's domain begins.

Receivers need to know this for two reasons. When an email comes from a subdomain that doesn't have its own DMARC record, the receiver has to find your main record instead. And when it checks alignment, it has to decide whether two domains, like `mail.example.com` and `example.com`, belong to the same organization. The domain at the top of your organization (`example.com` in this case) is called the organizational domain.

Take a name like `shop.example.co.uk`. Is the organizational domain `example.co.uk`, or `co.uk`? A person can tell that `co.uk` is a suffix shared by thousands of UK businesses, but a mail server can't work that out from the name alone. All it sees is a few labels separated by dots.

Under the old spec, receivers solved this with the Public Suffix List, a community-maintained list of domain endings like `.com` and `.co.uk`. Under RFC 9989, they ask DNS instead, using a process called the tree walk. The receiver looks for a `_dmarc` record at the sending domain and then at each parent domain above it, up to a maximum of 8 lookups, and works out the organizational domain based on which of those names have a record.

For `shop.example.co.uk`, the lookups go like this:

```plaintext
_dmarc.shop.example.co.uk   no record
_dmarc.example.co.uk        record found
_dmarc.co.uk                no record
_dmarc.uk                   no record
```

The only record is at `example.co.uk`, so the receiver treats that as the organizational domain.

If you have a single domain with one record at `_dmarc.example.com`, the tree walk reaches the same answer the Public Suffix List did, and you won't notice any difference. If you send email from subdomains, I'd publish a `_dmarc` record for each subdomain that sends email. That way, receivers find your policy on the first lookup, and nothing depends on how they work out your organizational domain.

Alongside the tree walk, RFC 9989 also recommends strict alignment, which you turn on with `adkim=s` for DKIM and `aspf=s` for SPF.

I'd be careful about switching to it without checking your setup first. As I explained earlier, alignment is about whether the domain that passed SPF or DKIM matches the domain in your From address. By default, DMARC uses relaxed alignment, where any domain within the same organization counts as a match, so `mail.example.com` matches `example.com`. Strict alignment requires the two domains to be exactly the same. So if your From address is at `example.com` and your email service signs messages with DKIM as `mail.example.com`, that passes DMARC today, but it'll start failing as soon as you switch to strict.

So before you make the change, check your aggregate reports to see which domains your senders actually sign with.

---

## A Record Before and After

To pull all of this together, let's apply these changes to a single record. This one belongs to a domain that's partway through a rollout. Its main policy is `quarantine` with `pct=25`, and it has `sp=none` because its newsletter subdomain isn't fully set up yet. It also still has the `ri` and `rf` tags, which used to set how often aggregate reports were sent and what format failure reports used:

```plaintext
; before
v=DMARC1; p=quarantine; sp=none; pct=25; ri=86400; rf=afrf; rua=mailto:dmarc@example.com

; after
v=DMARC1; p=quarantine; sp=none; np=reject; pct=0; t=y; rua=mailto:dmarc@example.com
```

Three things changed:

- `pct=25` became `pct=0; t=y`, so old and new receivers both apply the softer treatment while the remaining senders get fixed. That's a little gentler than the 25% the old record asked for, but it behaves the same on every receiver, which matters more at this stage.
- `np=reject` was added, so email from subdomains that don't exist gets rejected.
- `ri` and `rf` were removed. RFC 9989 dropped both, so receivers on the new spec ignore them.

Later, once the newsletter subdomain is set up properly, your reports have been clean for a while, and most receivers have moved to the new spec, the record can end up like this:

```plaintext
v=DMARC1; p=reject; sp=quarantine; np=reject; rua=mailto:dmarc@example.com
```

The main policy is now `reject`, subdomains get `quarantine`, and the testing tags are gone because there's nothing left to test.

After you publish a change, run the `dig` command from earlier again to check it. You should get exactly one line back. If you see two DMARC records, receivers will discard both of them, and your domain will effectively have no DMARC policy at all.

---

## Finding Out Who Sends Email as Your Domain

None of these changes help much if you move to `reject` and end up blocking your own email. So before I make a policy stricter, I want a complete list of everyone who sends email using my domain, so I can check that each one is legitimate and set up correctly.

Your aggregate reports already contain that list, but each sender only shows up as an IP address. On its own, an IP address doesn't tell you much. It could belong to your help desk tool, or to someone spoofing your domain (sending email that pretends to come from it).

The network the IP address belongs to is what usually tells you which is the case. Every IP address is part of a network run by some organization, such as an email provider, a cloud host, or an internet service provider. Each of those networks has an identifier called an Autonomous System Number (ASN), and looking up the ASN for an IP address tells you which organization runs it.

If you only have a few IP addresses to check, the `whois` command-line tool is all you need. A daily report can have many more rows than that, though, so I wrote a small Node.js script to do the lookups for me. It reads a report, keeps only the rows where both DKIM and SPF failed (a message passes DMARC if either one passes for your domain, so these are the messages that failed), and looks up the network for each IP address using the [<VPIcon icon="fas fa-globe"/>IP Geolocation API](https://ipgeolocation.io/documentation/ip-location-api.html) from [<VPIcon icon="fas fa-globe"/>IPGeolocation.io](http://IPGeolocation.io).

I work on that product, so keep that in mind if that matters to you when deciding whether to use it. The free plan includes 1,000 API credits a day, each lookup uses one credit, and the response includes the ASN, the name of the organization that owns the network, and the country. If you'd rather use a different service, you only need to change the `lookup` function in the script.

Aggregate reports arrive as email attachments at the address in your `rua` tag. Save one in a new folder, open a terminal in that folder, and install the script's only dependency, an XML parser:

```sh
npm i fast-xml-parser
```

Then save the following code in the same folder, in a file called <VPIcon icon="fa-brands fa-js"/>`dmarc-ips.mjs`:

```js title="dmarc-ips.mjs"
// Usage: IPGEO_API_KEY=your_key node dmarc-ips.mjs report.xml.gz
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { XMLParser } from "fast-xml-parser";

const API_KEY = process.env.IPGEO_API_KEY;
const file = process.argv[2];

// Most receivers send reports gzipped. Plain .xml files work too.
let xml = readFileSync(file);
if (file.endsWith(".gz")) xml = gunzipSync(xml);

// One parser reads both RFC 9990 and older RFC 7489 reports.
// removeNSPrefix also covers reports that prefix their tags with a namespace.
const parser = new XMLParser({
  removeNSPrefix: true,
  parseTagValue: false,
  isArray: (name) => name === "record",
});
const { feedback } = parser.parse(xml);

// Keep only rows where neither DKIM nor SPF passed for your domain
const failing = feedback.record
  .map(({ row }) => ({
    ip: row.source_ip,
    messages: Number(row.count),
    dkim: row.policy_evaluated.dkim,
    spf: row.policy_evaluated.spf,
  }))
  .filter((r) => r.dkim !== "pass" && r.spf !== "pass");

async function lookup(ip) {
  const params = new URLSearchParams({
    apiKey: API_KEY,
    ip,
    fields: "location.country_name,asn.as_number,asn.organization",
  });
  const res = await fetch(`https://api.ipgeolocation.io/v3/ipgeo?${params}`);
  if (!res.ok) throw new Error(`Lookup failed for ${ip}: HTTP ${res.status}`);
  return res.json();
}

const rows = [];
for (const r of failing) {
  const info = await lookup(r.ip);
  rows.push({
    ...r,
    asn: info.asn?.as_number,
    network: info.asn?.organization,
    country: info.location?.country_name,
  });
}

console.table(rows);
```

To run the script, set your API key as an environment variable and pass it the path to a report. The script unpacks `.gz` files itself, but Google sends its reports as `.zip` files, so unzip those first:

```sh ttile=".env"
IPGEO_API_KEY=your_key node dmarc-ips.mjs report.xml
```

On Windows PowerShell, set the key first with `$env:IPGEO_API_KEY="your_key"`, and then run `node dmarc-ips.mjs report.xml`. If the `npm install` step fails with the error "running scripts is disabled on this system", run `npm.cmd install fast-xml-parser` instead.

The script prints a table with one row for each failing IP address, showing how many messages it sent, its DKIM and SPF results, and the network details from the lookup.

---

## What My Own Report Showed

To show what this looks like in practice, I ran the script on a one-day aggregate report that Google sent for my domain. The report had eight rows. Six of them passed DMARC, so the script filtered them out, which left these two:

| ip | messages | dkim | spf | asn | network | country |
| --- | --- | --- | --- | --- | --- | --- |
| 209.85.220.41 | 1 | fail | fail | AS15169 | Google LLC | United States |
| 209.85.220.69 | 2 | fail | fail | AS15169 | Google LLC | United States |

Both IP addresses are on Google's own network, and both failed DKIM and SPF for my domain. At first glance, that looks worrying, as if someone were using Google's servers to send email as my domain.

The explanation was in the raw XML of the report. Each row has an `auth_results` block that shows the SPF and DKIM checks the receiver actually ran, including which domain each check was for. For these two rows, DKIM and SPF had both passed, just not for my domain. The messages had been forwarded by a Google Workspace account, so they arrived from Google's servers with SPF and DKIM checked against that account's domain instead of mine.

Google had also recorded `arc=pass` on those rows as its reason for delivering the messages anyway. ARC (Authenticated Received Chain) is a standard that lets forwarding services and mailing lists record the authentication results a message had before they passed it on. A receiver that trusts the forwarder can use those earlier results to deliver a message that would otherwise fail DMARC.

So nobody was spoofing my domain, and nothing was misconfigured on my end. The failures came from ordinary forwarding, and there was nothing for me to fix.

When you go through your own reports, this is how I'd sort each failing network:

- If it belongs to a service you use, like your email provider, CRM, or newsletter tool, it's most likely your own legitimate email that isn't set up correctly yet. Set up DKIM for that service, or add it to your SPF record, before you make your policy stricter.
- If it belongs to a big mailbox provider like Google or Microsoft, it's most likely forwarded email or a mailing list, as it was in my report. Check the `auth_results` for that row before you change anything.
- If it belongs to a hosting company you've never heard of, it's probably someone spoofing your domain. That's exactly what DMARC is there to stop, and moving to `p=reject` will block it.

One more thing about the country column: I wouldn't rely on it. For IP addresses that belong to cloud providers, or that use anycast (where the same address is served from many locations around the world), the lookup often shows the country where the network is registered, which isn't necessarily where the email was sent from.

---

## Quick Recap

![Checklist of five steps to take before moving your DMARC record to p=reject: fix pct, since any value below 100 is ignored by new receivers; test with pct=0; t=y until most reports show treewalk; add np=reject after checking that every subdomain you send from exists in DNS; give each sending subdomain its own _dmarc record; and explain every failing network in your reports.](https://cdn.hashnode.com/uploads/covers/68a30da5ed6e911eb30f473b/b5b87bf4-6960-4802-af66-598dfa28ed7f.png)

- Check your DMARC record for a `pct` tag. If it's set to anything below 100, it needs attention now, because receivers on the new spec ignore it and apply your policy to all failing email.
- To test a stricter policy, use `pct=0; t=y` while receivers on the old spec are still around, and switch to just `t=y` once your reports show that most receivers use `treewalk`.
- Add `np=reject` once your main policy is at `quarantine` or `reject`, after checking that every subdomain you send from exists in DNS. Remove the `rf` and `ri` tags while you're editing the record.
- If you send email from subdomains, give each one its own `_dmarc` record, and check which domains your senders sign with before you switch to strict alignment.
- Before you move to `reject`, run at least one aggregate report through the script and make sure you can explain every network that fails DMARC.

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "What Changed in DMARC in 2026? How to Update Your Records for RFC 9989",
  "desc": "If you own a domain that sends email, whether it's for a company, an app that sends password resets and receipts, or a personal website, DMARC is one way to keep email that pretends to come from your ",
  "link": "https://chanhi2000.github.io/bookshelf/freecodecamp.org/dmarc-rfc-9989-changes.html",
  "logo": "https://cdn.freecodecamp.org/universal/favicons/favicon.ico",
  "background": "rgba(10,10,35,0.2)"
}
```
