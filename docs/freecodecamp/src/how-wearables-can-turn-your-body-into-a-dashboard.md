---
lang: en-US
title: "How Wearables Can Turn Your Body Into a Dashboard"
description: "Article(s) > How Wearables Can Turn Your Body Into a Dashboard"
icon: fas fa-microchip
category:
  - Hardware
  - Article(s)
tag:
  - blog
  - freecodecamp.org
  - hw
  - hardware
head:
  - - meta:
    - property: og:title
      content: "Article(s) > How Wearables Can Turn Your Body Into a Dashboard"
    - property: og:description
      content: "How Wearables Can Turn Your Body Into a Dashboard"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/freecodecamp.org/how-wearables-can-turn-your-body-into-a-dashboard.html
prev: /hw/articles/README.md
date: 2026-11-26
isOriginal: false
author:
  - name: Shradha Puri
    url: https://freecodecamp.org/news/author/shradhapuri/
cover: https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/6103d1de-159f-474e-9981-b1c84778c5ff.png
---

# {{ $frontmatter.title }} 관련

```component VPCard
{
  "title": "Hardware > Article(s)",
  "desc": "Article(s)",
  "link": "/hw/articles/README.md",
  "logo": "/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

[[toc]]

---

<SiteInfo
  name="How Wearables Can Turn Your Body Into a Dashboard"
  desc="Have you ever found yourself waking up feeling perfectly normal and then being told by your wearable app that you've slept poorly? And perhaps not only that, but somehow finding yourself starting to f"
  url="https://freecodecamp.org/news/how-wearables-can-turn-your-body-into-a-dashboard"
  logo="https://cdn.freecodecamp.org/universal/favicons/favicon.ico"
  preview="https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/6103d1de-159f-474e-9981-b1c84778c5ff.png"/>

Have you ever found yourself waking up feeling perfectly normal and then being told by your wearable app that you've slept poorly? And perhaps not only that, but somehow finding yourself starting to feel a bit tired just because of it? Well, yeah, me too.

As a wearables person, I'm definitely not going to recommend that you give up on your tracking device and put it into a drawer. But there are some things we should discuss about when a number starts being valued above your actual feelings and how you can use your smart device effectively.

---

## Morning Scores and How They Affect Your Day

Readiness scores and sleep scores are designed to be glanceable. This is their key advantage. The problem is that glancing leads to checking, which leads to checking becoming an uncontrollable addiction. You reach for your smartphone before you even drink your first glass of water in the morning and receive a judgement about your own body.

In case of a high score, you feel great. In case of a low score, you look for reasons why you don't feel great. Your legs are heavy? Sure, sounds right. Your throat feels scratchy? Yep, most likely. But you felt just great 5 minutes ago.

There are a lot of discussions about sensors, battery life, and titanium finish (I'm guilty of this, too). But people spend little to no time on discussing the experience of having your health grade updated daily.

It also impacts your behavior. People avoid working out when the app says their recovery level is low and other people train when the score is green even if they feel terrible. In any case, the app makes a decision for you that your body used to make.

---

## Enter Orthosomnia

Sleep gave a name to this phenomenon. In 2017, researchers from Rush University and Northwestern [<VPIcon icon="fas fa-globe"/>described three patients](https://pmc.ncbi.nlm.nih.gov/articles/PMC5263088/) in a case series in the Journal of Clinical Sleep Medicine. The patients' sleep complaints came mostly from their tracker data. Stretches of light or restless sleep on the app had convinced them they had insomnia or weren't getting enough rest. The authors called it orthosomnia, or an obsession with "good" sleep (which is a nod to orthorexia, the unhealthy preoccupation with eating "correctly").

The part that really caught my attention is that one of the patients, a lady who had trouble feeling refreshed, believed her Fitbit over a lab study that demonstrated that she got plenty of deep sleep. It became quite difficult for anyone to convince her otherwise.

That being said, the study only focused on three cases so it's certainly not extensive. I won't go into too much hype about it. But if you've experienced seeing (and perhaps wincing at) your sleep score after waking up at 7 am, then you'll understand what I mean.

---

## Obsessing About the Number Makes You Sleep Worse

There's one point from the [<VPIcon icon="fas fa-globe"/>write-up about Rush University](https://rushu.rush.edu/news/sleep-trackers-can-prompt-sleep-problems) researchers that I'll remember forever. The subjects of the study were basically increasing the amount of sleep shown by their trackers by spending more and more hours in bed. But this goes against the recommendation of sleep therapists. So a device which is meant to improve a person's sleep was encouraging them to develop habits which hinder good sleep.

Dr. Kelly Glazer Baron, the first author of the study, also mentioned that these devices can't differentiate between light and deep sleep and may treat even reading in bed as sleep. She also emphasized that such devices can't be used to diagnose sleep apnea.

---

## How Accurate Is Your Dashboard?

This is a good question, because if all the data were perfectly measured, it wouldn't really matter. And in fact, wearables can actually deal with the basics pretty well. Distinguishing between asleep or awake periods and measuring their duration, for example. But estimating sleep stages is when they have a harder time: the classic deep, light, and REM classification we're all interested in.

[<VPIcon icon="fas fa-globe"/>A 2024 study in the journal Sensors](https://mdpi.com/1424-8220/24/20/6532) compared the performance of Oura Ring Gen3, Fitbit Sense 2, and Apple Watch Series 8 to polysomnography (PSG), which is the laboratory method gold standard. The test was carried out using 35 healthy volunteers, aged 20 to 50 years, during one night.

The results were interesting. All three wearables produced total sleep duration estimates that were statistically similar to the PSG results. They also detected sleep periods with at least 95% sensitivity (more on sensitivity below). But their ability to identify individual sleep stages varied considerably.

For light, deep, and REM sleep, the sensitivity results were:

- **Oura Ring Gen 3:** 78.2% for light sleep, 79.5% for deep sleep, and 76% for REM sleep.
- **Fitbit Sense 2:** 78% for light sleep, 61.7% for deep sleep, and 67.3% for REM sleep.
- **Apple Watch Series 8:** 86.1% for light sleep, 50.5% for deep sleep, and 82.6% for REM sleep.

These numbers tell us that even when a wearable can estimate how long you slept reasonably well, it may struggle to identify exactly which sleep stage you were in. For example, the Apple Watch identified only 50.5% of the deep-sleep periods recorded by PSG. That's quite a difference when we're talking about something as specific as sleep stages.

It's important to understand that sensitivity doesn't tell the whole story. It measures how often a device correctly identifies a particular sleep stage when PSG detects it, but it doesn't tell us how often the device's own sleep-stage predictions are correct. So these percentages are useful for understanding where wearables struggle, but they shouldn't be treated as an overall accuracy score.

There were also differences in the estimated duration of individual stages. Oura's estimates of wake, light, deep, and REM sleep were not significantly different from PSG. Fitbit overestimated light sleep by 18 minutes and underestimated deep sleep by 15 minutes. The Apple Watch underestimated deep sleep by 43 minutes and overestimated light sleep by 45 minutes.

As an Oura user myself, I find its sleep tracking useful, but these results show why I wouldn't treat every number as an exact measurement. The study suggests that wearables can be quite helpful in estimating overall sleep duration, while individual sleep-stage readings still have limitations. It's also worth remembering that this was a single-night study involving healthy sleepers, so we shouldn't assume the same results will apply to everyone or across different nights.

So, when your app tells you that you got 41 minutes of deep sleep, don't immediately assume that's exactly what happened. It's an estimate based on sensor data, not a laboratory measurement.

---

## All this Goes Beyond Sleep

Sleep gets all the credit, but heart rate, HRV, stress numbers and step counts can do exactly the same thing to your mind.

In a 2020 study, [<VPIcon icon="fas fa-globe"/>researchers at the University of Copenhagen](https://humanities.ku.dk/news/2020/fitness-watches-generate-useful-information-but-increase-patient-anxiety/) tracked 27 heart disease patients with arrhythmias or pacemakers for six months using Fitbits. They monitored sleep quality, heart rate, and physical activity.

Participants learned more about their health conditions and became motivated to exercise. But on the other hand, they became more anxious. Bad sleep numbers would frighten them and failing to achieve 10,000 steps per day made them feel guilty. Tariq Osman Andersen, one of the researchers, said that the overall effect of self-monitoring was "more problematic than beneficial."

This was a relatively small sample size with a certain health condition, so I don't want to generalize too much here about the overall benefits of sleep and fitness tracking. But the idea can apply to anyone. A concerning number without any additional information or context is easy to interpret as a danger signal.

---

## When Helpful App Features Become a Source of Pressure

A 2024 systematic review published in the [<VPIcon icon="fas fa-globe"/>Journal of Public Policy & Marketing](https://journals.sagepub.com/doi/10.1177/07439156231224731) explored the negative effects of health and fitness technologies. The researchers reviewed 65 publications and found that 42 of them (64.6%) reported negative emotional outcomes associated with these technologies. Guilt, pressure, stress, anxiety, and frustration were among the most commonly reported feelings.

But what I find interesting here is that the problem isn't necessarily the tracking itself. Some of the features designed to keep people motivated can also become a source of pressure.

The review identified unmet goals and negative feedback as two particularly important examples. Failure to achieve goals was discussed in 23 publications, while negative feedback appeared in 15. Reminders and notifications were also linked to feelings of stress and annoyance.

Think about daily goals, for example. Your wearable encourages you to complete 10,000 steps, close your activity rings, or maintain a sleep schedule. These targets can be useful, but repeatedly failing to achieve them can leave you feeling guilty or disappointed.

The same goes for feedback. Notifications reminding you about missed goals or showing poor performance can make you feel as though you're falling behind, even when you're making reasonable progress.

Then there's the gamification aspect. Leaderboards, achievement badges, streaks and social competitions encourage people to stay active and keep using their devices. But they can also make users compare their performance with others. When someone consistently sees their friends taking more steps or achieving better results, it can create unnecessary pressure and frustration.

This doesn't mean these features are inherently bad or that everyone will experience these problems. The review found associations between certain app features and negative emotional experiences, rather than proving that these features directly cause them in every user.

It makes sense when you think about it. These applications are designed to encourage you to check your progress, achieve your goals, and keep improving. But sometimes, the constant reminders of what you haven't achieved can become more noticeable than the progress you have actually made.

---

## Why Your Score Can Feel So Convincing

The number seems objective because it was read from the sensor and displayed on a neat app. In contrast, your own sense of being tired is vague and annoying, so the number becomes more believable even though it's not supposed to be so.

Also, the apps almost never inform you of the degree of uncertainty of the estimate. There's no small note saying that the result is an approximation with an error range. You only see "62" in red. Because the scores are yours, a low score is something very personal.

Things are even worse when you're already stressed out. If you're concerned about sleeping poorly, a poor score just proves it and can feel like it manifests it and you become stressed about the score as well.

---

## The Jewelry Problem

This one is unique to the area I'm talking about. The whole idea of smart rings and good-looking watches is that you simply forget they're there. You wear them to the gym, to dinner, and to bed. That's some serious design there.

That also means that the monitoring never ends and the scoring continues as well. A cumbersome device that's removed before bed takes a rest automatically. Not so with a ring you forget about.

---

## Where Tracking Genuinely Helps

I'm not trying to say that this data is pointless, since it isn't. Realizing that you have poor sleep from eating late dinners or traveling a lot can ruin your whole week, but it can be valid information. It can even help you realize that you've been living on five hours of sleep a day for a month, which might encourage you to make some changes. After all, these applications are great at picking up patterns.

This is where the problem lies: when you use the same application to assess one night's sleep or how you feel on one particular morning, that's not the best information. Patterns over time hold the most valuable data. One individual assessment is nothing more than noise.

::: important What I'd Actually Do

I'm not anti-tracking. I just think you should set a few ground rules to help you use the app in a helpful way.

- Look at weekly trends, not single nights. One bad score tells you almost nothing.
- Check how you feel first, then open the app. If you feel fine, the score doesn't matter nearly as much.
- Turn off notifications that nudge you about sleep or stress.
- If a number makes you feel worse for a couple of weeks straight, take a break. A week without your ring is fine. See how you feel without it.
- For real symptoms, see a doctor. Trackers can give you something to ask about, but they can't diagnose you.

:::

---

## Wrapping Up

The technology isn't necessarily the bad thing here. My study of the existing literature reveals that the problem arises when the number starts to overrule your personal experience and feelings. And we shouldn't forget that we're all able to track our own health and how we feel without these tools.

Still, wearables are great at detecting patterns and they're very good at basics. Just remember that anything else is just an educated guess.

So I encourage you to look at the numbers, take and use what's valuable to you, and move on with your life.

Put on the ring, appreciate the data, and every once in a while check in with yourself about how you actually feel rather than what the app suggests you should feel. If there's disagreement, I'd believe yourself over a device.

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "How Wearables Can Turn Your Body Into a Dashboard",
  "desc": "Have you ever found yourself waking up feeling perfectly normal and then being told by your wearable app that you've slept poorly? And perhaps not only that, but somehow finding yourself starting to f",
  "link": "https://chanhi2000.github.io/bookshelf/freecodecamp.org/how-wearables-can-turn-your-body-into-a-dashboard.html",
  "logo": "https://cdn.freecodecamp.org/universal/favicons/favicon.ico",
  "background": "rgba(10,10,35,0.2)"
}
```
