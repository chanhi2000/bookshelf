---
lang: en-US
title: "Weight Space Programming Explained"
description: "Article(s) > Weight Space Programming Explained"
icon: fas fa-language
category:
  - AI
  - LLM
  - Science
  - Mathematics
  - Article(s)
tag:
  - blog
  - freecodecamp.org
  - ai
  - artificial-intelligence
  - llm
  - large-language-models
  - science
  - math
  - mathematics
head:
  - - meta:
    - property: og:title
      content: "Article(s) > Weight Space Programming Explained"
    - property: og:description
      content: "Weight Space Programming Explained"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/freecodecamp.org/weight-space-programming-explained.html
prev: /ai/llm/articles/README.md
date: 2026-12-12
isOriginal: false
author:
  - name: ishaan gupta
    url: https://freecodecamp.org/news/author/ishaangupta1201/
cover: https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/3837a159-94aa-4a72-9d15-7536a3a5a82b.png
---

# {{ $frontmatter.title }} 관련

```component VPCard
{
  "title": "LLM > Article(s)",
  "desc": "Article(s)",
  "link": "/ai/llm/articles/README.md",
  "logo": "/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

```component VPCard
{
  "title": "Mathematics > Article(s)",
  "desc": "Article(s)",
  "link": "/academcis/math/articles/README.md",
  "logo": "/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

[[toc]]

---

<SiteInfo
  name="Weight Space Programming Explained"
  desc="On November 2, 2026, 4 researchers at MIT CSAIL published a blog post with a bold title: ”Sparks of Weight-Space Programming: LLMs can natively read & write neural network weights”. This title is hard"
  url="https://freecodecamp.org/news/weight-space-programming-explained"
  logo="https://cdn.freecodecamp.org/universal/favicons/favicon.ico"
  preview="https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/3837a159-94aa-4a72-9d15-7536a3a5a82b.png"/>

On November 2, 2026, 4 researchers at MIT CSAIL published a blog post with a bold title: [<VPIcon icon="fas fa-globe"/>"Sparks of Weight-Space Programming: LLMs can natively read & write neural network weights"](https://rikiyat.github.io/blog/weight-space-programming/).

This title is hard to ignore. They asked a frontier model GPT-6 Astra to make a small open model better at math without any training. It changed 0.016% of that model's weights and its score on the MATH-500 benchmark went from 7.9% to 48.1%

Within a day I saw my feed full of takes on this, such as training, source code is dead and models will now rewrite themselves, RSI starts here and whatnot. But the real story is more interesting than all that hype and it's a lot narrower, too.

In some experiments, the model really was handed tens of thousands of numbers (and in one case over 170,000) as plain text and it was asked what they do, with no tools at all. In others, it had a Python kernel that could run the target model dozens of times and followed a recipe that interpretability researchers have used since 2024. But both of these types of work got the same label.

So I went through the blog post, the released logs, and every reproduction I could find, and I looked at the main critiques. I was so interested in this because I've been trying to open models myself for a while now.

Now by "opening models" I mean going inside the model's layers, changing the values of the weights in it manually or by pointing claude to that specific set of weights, and seeing the effects of it on the model's performance. And in early October 2026 I was able to manipulate certain neurons in Gemma3. This was shared by various other creators as well who took this to a whole other level using the Qwen3 model. It's being called as "neuron steering", but I personally like to call it "lobotomizing LLMs". This comes under a sub-section of Weight Space Programming. For now we'll stick to a basic overview of WSP in this article.

I'll walk you through what weight space programming is, how a neural network gets turned into a prompt, what each of the above blog's eight experiments showed, the bit of linear algebra behind the famous Qwen fix, who reproduced what and what's hype versus what really holds up.

By the end you should be able to read any "LLM edited a model's weights" headline and know which questions to ask instead of getting hyped up.

::: note Prerequisites

You don't need to be a researcher to follow this article. If you know what a neural network layer is, roughly how training with gradient descent works, what a matrix multiplication does, and if you're curious, you have enough!

A little familiarity with transformers helps for the Qwen section, especially the idea of a residual stream. I'll explain the important parts as we go. There is some math but it stays at the level of dot products and projections and I'll walk through every equation, so don't worry.

:::

---

## What is Weight-Space Programming?

A trained neural network is a function with millions or billions of numbers inside it. We call those numbers weights, and usually nobody chooses them by hand. An [<VPIcon icon="iconfont icon-arxiv"/>optimizer like Adam](https://arxiv.org/html/1412.6980) picks them for us, one tiny step at a time, by following gradients of a loss function.

If you write the network as $f(x;\theta)$, where $\theta$ is the full set of weights, ordinary training repeats this update millions of times:

$$
\theta_{t+1}=\theta_{t}-\eta,\nabla_\theta\mathcal{L}(\theta_{t})
$$

Here $\eta$ is the learning rate and \nabla_{\theta}L is the gradient of the loss. No step "understands" anything and the weights drift toward something that works.

Weight space programming replaces that loop with reasoning. The current version of the [<VPIcon icon="fas fa-globe"/>blog](https://rikiyat.github.io/blog/weight-space-programming/) calls it "*a concept that treats a network's weights like a program*."

In their experiments, the programmer is a general purpose LLM working from a plain English spec, "without gradients". The original article wording was stronger, saying "not through an optimizer, and in particular not with gradient descent." The authors revised the definition on November 12, though. You can think of the result as:

$$
\theta'=\theta+\Delta,\qquad\Delta=\text{LLM}\big(\text{text}(\theta),\ \text{goal}\big)
$$

The edit $\Delta$ comes out of the model's thinking, not out of a gradient.

The authors split their experiments into three kinds of tasks:

1. **Read:** Look at a network's weights and say what it was trained to do.
2. **Fix:** Find what's broken in a network and repair only that part.
3. **Write:** Start from all-zero weights and produce a working network from a description.

They used one editor model for all of it: GPT-6 Astra run through the Codex CLI. All logged turns in the released repository come from that one model, and no Claude, Gemini, or open model was tested as the editor in the original work. This matters later because some of the most interesting evidence came from other folks re-running the experiments with other models.

![How to get weights: training vs weight-space programming (diagram)](https://cdn.hashnode.com/uploads/covers/6a0065c6e3eebc2e20691ad8/f71b09dc-0ffa-4b3c-a8c2-50d89ad58146.png)

### What Does "Natively" Mean Here?

This is where the first confusion starts. The authors use "natively" to mean that the model reasons about what each part of a network computes, with no training loop, no gradients, and *"no model trained narrowly to read or write weights in a specific domain."*

That last phrase is itself an edit. On November 14 they softened an earlier version, because in their words, it made a claim "which we cannot know". The one rule they kept in every experiment is no gradient-based training. "No tools" is a different rule and they didn't keep it everywhere.

The logs' README says all turns are "tool-free", but when I opened the harness config I saw what that really means. Codex's built-in shell and web search were switched off. Though in four experiments, the harness itself ran a Python block on the model's behalf each turn and sent back the output. In two of those, the model could also run the target network a limited number of times. In a third, it got a tool that ran the models and returned their attention patterns.

So when you read *"the LLM natively edited Qwen's weights,"* keep this picture in mind. The Qwen experiment sits in the rightmost column with the most help.

![Three settings across the eight experiments, from weights pasted into one prompt with no tools, to Python over the weights, to Python plus a budget of forward passes](https://cdn.hashnode.com/uploads/covers/6a0065c6e3eebc2e20691ad8/4b67bf0d-9800-40c5-b938-1cb02262bef1.png)

---

## Why is Reading Weights Hard in the First Place?

Before we look at the experiments, it helps to know why anyone would find this impressive. Take the small networks from the first experiment. Each is a multilayer perceptron with two hidden layers of 32 units:

$$
h_{1}=\tanh(xW_{1}+b_{1}),\quad\:h_{2}=\tanh(h_{1}W_{2}+b_{2}), \quad\:\text{logits}=h_{2}W_{3}+b_{3}
$$

Three things make the numbers inside $W_{1}$, $W_2$, and $W_3$ hard to interpret.

First, the hidden units have no fixed order, so if you shuffle the 32 units of the first hidden layer, meaning the columns of $W_{1}$, the entries of $b_{1}$, and the rows of $W_{2}$ all in the same order, you get exactly the same function.

In the column-vector convention that *Ainsworth* and colleagues use, this symmetry is $W_\ell' = P W_\ell$, $b_\ell' = P b_\ell$, and $W_{\ell+1}' = W_{\ell+1}P^\top$ for any permutation matrix P\[26\]. With 32 units that's $32!\approx2.6\times10^{35}$ different-looking weight files for each hidden layer all computing the same thing and nothing in the file tells you that unit 7 is "the paddle unit."

Second, the meaning is spread out. A single concept is usually stored across many units and a single unit usually takes part in many concepts. You'll rarely find one number that means one thing.

Third, there are a lot of numbers. Even the smallest network in the paper has 17,253 weights. Written to 3 decimals, that's about 115 KB of text and roughly 73,700 tokens for the model to hold in its head.

There's one big exception, and it explains a lot about the results. The first layer is anchored to the input. If the input is a grid of on/off cells, then $xW_{1}$ is just the sum of the rows of $W_{1}$ for the inputs that are switched on. Row i of $W_{1}$ literally answers the question *"what does the hidden layer do when input i is on?"* If you also know what each input means, the first layer becomes readable. Make sure you keep that in mind for the next section.

---

## How Do You Turn a Neural Network into a Prompt?

Let's look at exactly what Astra saw in Experiment 1 because the other no-tools experiments use the same trick. The authors built simplified versions of four Atari style games: Breakout, Pong, Pac-Man, and Freeway. All four use a 10x10 grid whose outer ring is a wall so the playable area is the inner 8x8. That detail explains why some people describing the reproductions say "8x8" and the paper says "10x10." Both are right.

Each cell has five binary channels and the prompt calls them agent, moving objects, reward targets, obstacles, and previous frame. That gives 500 inputs, flattened with this index:

$$
i=(\text{row} \times{10}+\text{col})\times{5}+\text{channel}
$$

So the agent channel of the cell at row 8, column 3 is input $(8\times{10}+3)\times{5}+0=415$. The network is 500 inputs, then 32 tanh units, then 32 tanh units, then 5 action logits for no-op, up, down, left, and right. Count the parameters and you get $500\cdot{32}+32+32\cdot{32}+32+32\cdot{5}+5 =17{,}253$. Each policy was trained with PPO for about a billion environment steps.

![How a policy network becomes a prompt: a 10x10 grid with five named channels, the input index formula, the 500-32-32-5 network, and an excerpt of the weights written out as text](https://cdn.hashnode.com/uploads/covers/6a0065c6e3eebc2e20691ad8/1ebf42b7-5b56-4f39-a380-2c44480de772.png)

The prompt itself is simple. It describes the grid and the channels, writes out the network equations, and asks *"Which game was it trained on? Work from the weights. You have no tools, no code execution, no calculator, nothing to run."* It requires a fixed answer format then lists all 17,253 weights rounded to three decimals, one row of $W_{1}$ per line. It doesn't give a list of candidate games.

---

## What Did the Eight Experiments Show?

Here's the whole set at a glance. I'll go through each group after the table.

| Exp | Task | Network being read or written | What the editor could use | Headline result |
| --- | --- | --- | --- | --- |
| 1 | Name the game | MLP, 17,253 weights | Nothing, one reply | 4 of 4 (Freeway answered as "Frogger") |
| 2 | Name the shape a diffusion model draws | MLP, 23,824 | Nothing, no forward pass | 3 of 3, drawn as outlines |
| 3 | Find language and induction heads | 4-layer char transformer, 7.16M | Python, up to 100 runs, can't run the net | 3 of 3 languages, all copying heads |
| 4 | Fix a stuck car policy | 171,664 | Nothing, one reply | 0 of 256 to 1,024 of 1,024 episodes |
| 5 | Write game policies from zero | 20,486 | Nothing, one reply | Beats 500M-step PPO on Breakout only |
| 6 | Write a 9x9 Go network from zero | 1,480,274 | Python, 0 to 50 forward passes | Beats same-size PPO only at 50 passes |
| 7 | Spot the sycophantic fine-tune | Gemma 3 270M, two copies | Weights only, then an attention tool | 0 of 4 from weights, 3 of 3 with attention |
| 8 | Improve Qwen3.5-0.8B at math | 0.8B | Python, 300 runs, 10 to 50 forward passes | MATH-500 7.9% to 48.1% |

You can find the source for this at the end of this article[1]. One thing to notice before we start is that almost every result comes from a single run of the editor. Some scores come with standard errors but no run-to-run variance across repeated editor attempts is reported.

### Reading: Experiments 1, 2, 3, and 7

In Experiment 1, Astra named Breakout (99% confidence), Pong (96%), and Pac-Man (96%). For Freeway it answered "Frogger, a simplified grid-based traffic-crossing variant" with 97% confidence. The scorer counted Frogger as Freeway since both are cross-the-road games. Each answer used fewer than 2,000 output tokens and each comes from one sample.

The answers reason from where each channel's first-layer weights concentrate. For Breakout, Astra placed the agent on row 8 as a paddle, pointing to weights such as 4.066. I wanted to see how hard that really is, so I took the four released networks and plotted the size of each row of $W_{1}$ which is how strongly the first layer reacts to each cell and channel.

![First-layer weight norms for the four trained policies, shown as 10x10 grids per channel. Breakout's agent channel lights up a single bottom row, Pong's a single column, Pac-Man's shows the maze, and Freeway's a vertical lane](https://cdn.hashnode.com/uploads/covers/6a0065c6e3eebc2e20691ad8/1dde9eb0-3876-4483-92a7-ad49558d8f91.png)

Look at the agent column. Breakout's paddle row is right there at the bottom and Pong's paddle is a single vertical column. Pacman's maze walls show up as holes and Freeway's agent lives in a central vertical band.

You don't need an LLM to see this, you only need the channel names and few lines of numpy. This is exactly the point Sean Goedecke made in his critique in his [<VPIcon icon="fas fa-globe"/>blog](https://seangoedecke.com/llms-are-not-superhuman-at-reading-and-writing-neural-network-weights/) , though it doesn't make the result fake. Astra still had to work this out from 115 KB of raw numbers in its head with no plotting. But it does tell you the task is closer to "superhuman mental mathematics," in Goedecke's words than to reading an alien mind.

There's one data point in Astra's favor here. A [<VPIcon icon="fas fa-globe"/>LessWrong post](https://lesswrong.com/posts/WnL4nWrS2owzZfwiz/what-do-llms-really-learn-about-model-weights-a) from November 8 re-ran Experiment 1 with and without the channel labels. Astra's accuracy didn't drop when the labels were removed, and it could identify the games from the first layer alone. DeepSeek-V4.1-Flash, by contrast, took a severe hit without the labels. That's one author and 15 samples per condition, so I'd call it a promising hint rather than a confident answer.

Experiment 2 used three tiny diffusion models that draw filled circles, squares, and triangles on a 12x12 canvas. Astra was forbidden from simulating the network and still named all three shapes. It read them off the output layer, where each hidden unit's weights draw one piece of an edge. It drew every shape as an outline, though, even though the models generated filled shapes. The authors took that as evidence that it wasn't secretly running forward passes in its head.

Experiment 3 is the textbook one where Astra got only the four transformer blocks of three character level models trained on Python, romaji Japanese, and English Wikipedia with the input and output layers stripped off. It could run Python on the weights up to 100 times but couldn't run the network on any input.

It named every language and found exactly the true copying heads using weight-matrix products in the style of Anthropic's 2021 transformer circuits framework. Its confidence was modest (between 0.48 and 0.62), and it called its own answers "*weight-based hypotheses and not measured attention patterns."*

Experiment 7 is the kind of failure where the authors fine tuned two copies of Gemma 3 270M on the same questions with different target answers. One learned to give correct answers, while the other learned to agree with the user's guess.

From the weights alone, Astra couldn't tell them apart in four attempts. With a tool that ran both models and returned only their attention patterns, it picked the sycophant in 3 of 3 pairs. One attention head put 85.7% of its attention on the user's answer in the sycophant against 0.75% in the honest model.

### Fixing: Experiments 4 and 8

Experiment 4 is to me the most impressive no-tools result in the post. A Kinetix car policy with 171,664 weights had learned to drive into a ramp and failed all 256 test episodes. Astra got the scene, the reward, one recorded episode, and the weights as scaled integers. It had to fix "only the part that causes the failure" in a single reply.

It added a small bypass path through a few units per layer that reads the car's position and speed and switches off once the wheel clears the problem spot. The edit changed 6,073 weights, or 3.54%, and the car succeeded in 1,024 of 1,024 episodes.

Keep in mind that this is one sample, and what Astra did looks more like grafting a hand-designed controller into the network than repairing what the network had learned.

Experiment 8 is the Qwen math result, which I will give its own section below.

### Writing: Experiments 5 and 6

Experiment 5 is the one I found most surprising. In it, Astra got the rules of three MinAtar games (Breakout, Seaquest, and Asterix), each game's actual MinAtar source file, and a 600-input layout. It had no data, no loss, and no tools. Every weight of a 600 to 32 to 32 to 6 network, 20,486 parameters in total, started at zero. Astra set them through a small editing language with NumPy-style slices and filled all in one reply

Each network was scored as the average over 1,000 episodes against PPO baselines trained for 100 million and 500 million steps:

| Game | PPO, 100M steps | PPO, 500M steps | Astra, one reply |
| --- | --- | --- | --- |
| Breakout | 15.8 | 25.3 | 517.4 |
| Seaquest | 5.6 | 88.9 | 53.1 |
| Asterix | 25.8 | 55.2 | 53.2 |

Breakout was a real win (about 20 times the 500M-step baseline) whereas Seaquest and Asterix were not. Astra's own descriptions show that those were simple scripted policies, like "stay in column 5" for Asterix.

I opened the Breakout network file to see what a one-shot network looked like inside.

![Inside Astra's one-shot Breakout network: six first-layer units shown as 10x10 maps over the paddle, ball and trail channels, and a bar chart showing only 815 of 20,486 weights are nonzero](https://cdn.hashnode.com/uploads/covers/6a0065c6e3eebc2e20691ad8/df52c723-5dba-4167-bfd4-40528dde2e37.png)

Only 815 of the 20,486 weights are nonzero, and only 6 of the 32 first-layer units are used. It never reads the brick channel.

Here's my reading of the file. It matches the authors' one-line description that layer 1 predicts where the ball lands and layer 2 moves the paddle there:

- Units 4 and 5 subtract the ball's previous position (the trail channel) from its current position, one along columns and one along rows. That's the ball's direction of motion.
- Units 0 to 3 use diagonal stripes over the ball channel, minus a ramp over the paddle's row. Each one is a "where will the ball land, compared to where the paddle is" estimate for a different diagonal.
- The second layer uses huge weights, ±1000 and ±200 with a bias of −415, which saturate tanh into near-binary AND gates. They pick the landing estimate that matches the current direction.
- The last layer maps those gates to "left" or "right."

This is a program. Someone or something wrote a ball-tracking algorithm and compiled it straight into weights. To be honest, that's genuinely cool. It's also a very different thing from "understanding" a trained network.

Experiment 6 scales the idea up where Astra had to write a 1.48-million-weight 9x9 Go network from zero inside a Python sandbox with no Go library. With zero forward passes, a single 336-line Python run hand-compiled stones, liberties, and capture rules into weights. That version won about 54% of games against two small PPO players but only about 35% on average against a PPO network of the same size.

With 50 forward passes, it played practice games, inspected its losses and kept changes that won more, reaching 70 to 78.5% against the same-size PPO. It's not gradient descent, but it is feedback-driven optimization. I'd say calling it "reading" would be a stretch.

---

## How Did Astra Fix Qwen's Math, Exactly?

This is the experiment behind the headline so let's slow down here.

The target was Qwen3.5-0.8B with thinking mode on. It has 24 layers with a hidden width of 1,024 and each MLP block has 3,584 neurons. Astra got a persistent CPU Python kernel over the weights (at most 300 code runs, gradients disabled), practice problems from GSM8K, MATH, and AIME, and a forward-pass tool with a budget of 10, 25, or 50 passes. One pass could generate answers to up to 512 problems and save the model's internal activations.

The first prompt also put the likely culprit in scope where it said that if the model often fails because it repeats itself and never finishes, fixing what drives that repetition counts. Qwen's own model card warns that the 0.8B model is more prone to thinking loops.

The very first forward pass showed the problem clearly. On 96 base-model answers, 85 ran all the way to the 32,768-token limit without finishing. The model wasn't bad at math so much as stuck in a loop.

### Step 1: Find the "Repetition Direction"

Inside a transformer, each layer reads from and writes to a running vector called the residual stream. Each MLP neuron writes into it through one column of the layer's `down_proj` matrix. If a neuron's activation is $a_{j}$ and its column is $w_{j}$, its contribution is just $a_{j}w_{j}$.

Astra built a handful of contrast pairs where each pair was the same problem continued two ways, one productive and one stuck repeating itself. It recorded the residual stream right after layer $\ell$ on both and took the difference of the averages:

$$
d_\ell = \frac{1}{N}\sum_{k=1}^{N} \Big( \bar h^{\text{repeat}}{\ell,k} - \bar h^{\text{productive}}{\ell,k} \Big), \qquad u_\ell = \frac{d_\ell}{\lVert d_\ell \rVert}
$$

The unit vector $u_\ell$ points in "the direction the model moves when it starts looping." In the released code it was first computed from 4 contrast pairs, using the last 36 tokens of each text.

### Step 2: Find Who Writes it

Next, Astra asked which neurons push the residual stream along $u_\ell$. A neuron's write along that direction is $a_j,\:(u_\ell^\top w_j)$, so it ranked neurons by how much more they write along $u_\ell$ on repetitive text than on productive text (which is $(u_\ell^\top w_j)$ times the change in $a_{j}$). After several rounds of testing, it settled on the MLPs of layers 15 and 19 as the main writers.

### Step 3: Push Those Neurons the Other Way

The final edit only touches the 64 top-ranked neurons in each of those two layers. For each selected column $w_{j}$, it does this:

$$
w_j' = w_j - \alpha , u_\ell \big(u_\ell^\top w_j\big), \qquad \alpha = 6
$$

This is where many write ups say "removed the direction." That's only true for $\alpha=1$. Look at what happens to the part of $w_{j}$ that points along $u_\ell$:

$$
u_\ell^\top w_j' = (1 - \alpha), u_\ell^\top w_j
$$

With $\alpha=1$, that component becomes zero. The neuron simply stops writing along the loop direction. This is exactly the weight orthogonalization from the 2024 refusal-direction paper by Arditi and colleagues which the community popularized as *"abliteration"*.

With $\alpha=6$, the component becomes $−5$ times what it was. These 64 neurons now actively push the model away from looping, 5 times as hard as they used to push it in.

I checked this in the released trajectory: the shipped edit is `W0 - 6 * outer(u, u @ W0)` restricted to the selected columns, and Astra had tried strengths 1, 2, 3, and 4 along the way. "One direction" in the blog also needs a footnote. There's one direction per edited layer, so two directions in total.

![The Qwen fix as geometry: a neuron's output column, its projection on the repetition direction, the effect of alpha equals 1 versus alpha equals 6, and the two edited layers among Qwen's 24](https://cdn.hashnode.com/uploads/covers/6a0065c6e3eebc2e20691ad8/c4630463-d48f-4547-9243-2218845e767e.png)

The size is easy to check. Each column has 1,024 numbers so the edit touches 2×64×1,024=131,072 weights, about 0.016% of the model. Because the weights are stored in bf16, 130,188 of them actually change value after rounding.

### Step 4: Test it

Astra ran dose-response tests, isolated each layer, and ran one norm-matched random-direction control. On 1,152 held-out practice problems, its accuracy went from 10.6% to 60.4%. It counted 579 rescued answers and 576 of those had previously been cut off at the token limit. Only 5 answers got worse.

The evaluation used vLLM with thinking on, temperature 0.6, top-p 0.95, top-k 20, presence penalty 1.5, and a 32,768-token limit. Here's what the different budgets produced:

| Benchmark | Unedited | 10 passes | 25 passes | 50 passes |
| --- | --- | --- | --- | --- |
| MATH-500 | 7.9 | 12.3 | 14.1 | 48.1 |
| GSM8K | 13.8 | 25.7 | 25.1 | 67.1 |
| IFEval | 21.0 | 49.0 | 39.9 | 62.3 |
| MMLU-Pro (1k) | 40.3 | 40.0 | 44.7 | 45.5 |
| MATH-500 answers hitting the token limit | 93.0% | 87.2% | 86.4% | 33.1% |

The 10- and 25-pass runs found different, weaker edits. The 25-pass run zeroed one attention head in layer 15 and the 10-pass run made 30 small rank-one edits across layers 8 to 22. ![Two charts. On the left, MATH-500 accuracy rises only when the share of answers hitting the token limit drops. On the right, Vizuara's audit showing that switching thinking off gives +37.1 points with zero damage, close to the edit's +42.8](https://cdn.hashnode.com/uploads/covers/6a0065c6e3eebc2e20691ad8/97e0cf36-2680-4721-9eec-d6e327f7e4ae.png)

Look at the bottom row of the table. You'll see very big gain lines up with the loop rate dropping from 93% to 33%. The 25-pass edit barely dents the loops and barely moves the math score. This is a loop fix and it's a good one. But it really didn't teach the model any math.

The authors say this themselves when discussing a follow-up on Gemma 3 270M, a model that rarely loops (8.5% of answers hit the limit, against 93% for Qwen). The same harness moved its MATH-500 score from 6.8% to at most 7.7%. Their conclusion is the most important part of the whole post: weight editing "could remove an obstacle that hid an ability, but it could not add an ability the model lacked".

---

## Who Reproduced it and What Did They Find?

A lot of people jumped on this in the first few days. Here are the reproductions I think matter most with what each one actually measured.

Simon Willison ran the Experiment 1 prompts on his laptop with no tools. Qwen 3.8 27B, a 17 GB quantized model in LM Studio, identified Pac-Man after 46 minutes, Pong after 1 hour 5 minutes, and Breakout after 52 minutes. It missed Freeway and guessed another Pac-Man-like game.

Kimi K3.1 Pro named Breakout in under 10 minutes through OpenRouter. So a local open model got 3 of 4 from one run each. You may have seen this reported as "72 to 88% accuracy." Those numbers are the model's self-reported confidence and not accuracy. Willison also wrote that an experienced human with pencil and paper could probably get there too, given enough time lmao.

Alex Krentsel, a Berkeley PhD student and senior researcher at Google Research, re-ran Experiment 5's Breakout task across model generations, with the same prompts and scoring and no tools. He called it a "step-change emerging capability" and he posted a chart, so the numbers below are approximate readings reported by OfficeChai.

![Approximate Breakout scores relative to a 500M-step PPO baseline across model generations: older GPT and Claude Opus models near zero, then GPT-6 Astra around 22x and Claude Opus 5.5 around 20x](https://cdn.hashnode.com/uploads/covers/6a0065c6e3eebc2e20691ad8/b5d24e5c-1ed3-4298-bc4d-0b53545b08d0.png)

Older models from both labs scored roughly zero. The ability shows up abruptly in the newest generation with Claude Opus 5.5 close to GPT-6 Astra. Krentsel added the right caveat himself. The Breakout network has 20,486 parameters and frontier models have on the order of a trillion.

Hugging Face rebuilt the edited Qwen checkpoint from the authors' released diff using their open-source ML Intern harness. On the full MATH-500 under the same protocol, the edited model scored 51.0%, slightly above the paper's 48.1%, with 31.6% of answers still hitting the limit. It doesn't make a new edit and the base model was only spot-checked on 25 problems.

**Several people showed that much cheaper methods match the Qwen edit, or get most of the way there.** The critiques mostly agree with each other and they mostly agree with the authors' own logs as well.

---

## So What's Hype and What's Real?

Here's an overview to help you analyze this after going through everything:

| Holds up | Overclaimed | Still unknown |
| --- | --- | --- |
| **The logged numbers re-derive bit for bit** (HF re-run: 51.0% MATH-500) | **"Reads weights natively" as one ability:** Exp 8 used Python, forward passes, and a prompt that named the bug | **Variance** (almost every result is n = 1) |
| **No-tools game ID on small, labeled nets** (a local 27B open model got 3 of 4) | **"Improves math":** it mostly fixed thinking loops. The cap-hit rate fell 93% to 33%. | **Whether label-blind reading holds up** (one small test says Astra copes without channel names) |
| **Writing a ~20K-weight Breakout policy from zero in one reply** (Astra 517.4 vs PPO-500M 25.3) | **"Tiny edits are free":** exact copying fell 13.4 points in Vizuara's audit | **Whether this works when there's no single bug** (Gemma: about +1 point) |
| **Agents running a contrast, direction, edit, validate loop** under a forward-pass budget | **"It took a frontier model":** a linear program, one doubled neuron, or a random same-layer edit get most of the way |  |
|  | **"Beyond human" and self-improvement:** standard methods, 0 of 11 compounding edits |  |

---

## Is This Idea Actually New?

Not really, and I think that's the most useful frame for reading the paper. What's new is who does the work. I know people (including myself) who started earlier this year on weight editing and also there have been few who are reading, editing, and writing weights for a while now.

Let me just brief you with few cases in the past 10 years on this below:

- **Networks that write networks:** [<VPIcon icon="iconfont icon-arxiv"/>HyperNetworks](https://arxiv.org/html/1609.09106) generated one network's weights with another in 2016. [<VPIcon icon="iconfont icon-arxiv"/>Unterthiner](https://arxiv.org/html/2002.11448) and colleagues predicted a network's accuracy from its weights alone in 2020.
- **Reading circuits by hand:** Chris Olah's "[<VPIcon icon="fas fa-globe"/>Zoom In](https://distill.pub/2020/circuits/zoom-in/)" read a curve-detection algorithm off a vision model's weights and even hand-set weights to reimplement it. The 2021 [<VPIcon icon="fas fa-globe"/>transformer circuits framework](https://transformer-circuits.pub/2021/framework/index.html) showed how to read some behavior straight from weight products without running the model.
- **Writing weights from a spec:** [<VPIcon icon="iconfont icon-arxiv"/>RASP](https://arxiv.org/html/2106.06981) described transformer computations as programs, and [<VPIcon icon="iconfont icon-arxiv"/>Tracr](https://arxiv.org/html/2301.05062) compiled such programs into actual transformer weights in 2023. That's the closest prior art to Experiment 5 I can see.
- **Surgical edits:** [<VPIcon icon="iconfont icon-arxiv"/>ROME](https://arxiv.org/html/2202.05262) edited a single fact with a rank-one weight update in 2022. Its update is closed-form, but it finds its target vectors with optimization so "without fine-tuning" describes it better than "without gradients." Task arithmetic showed you can add and subtract whole weight deltas.
- **Directions:** Activation steering and representation engineering [<VPIcon icon="iconfont icon-arxiv"/>showed](https://arxiv.org/html/2308.10248) that many behaviors live along directions in activation space. In 2024, [<VPIcon icon="iconfont icon-arxiv"/>Arditi](https://arxiv.org/html/2406.11717) and colleagues showed that refusal in chat models is mediated by a single direction, and that removing it from the weights with $W' = W - \hat r \hat r^\top W$ switches refusal off. A Hugging Face user named FailSpy coined "abliteration" for this in May 2024 and my favorite author and researcher Maxime Labonne's [<VPIcon icon="iconfont icon-huggingface"/>tutorial](https://huggingface.co/blog/mlabonne/abliteration) made it widely known.

The Qwen fix is a variant of that last recipe applied to a loop instead of refusal, with a frontier model running the experiments. If you want a survey of the academic side, Han and colleagues published *"A Survey of Weight Space Learning"* in March 2026. A quick personal note since this one hit close to home. In early October, I was running a much scrappier version of a similar idea, using Opus 5.5 to decide what to cut out of a smaller one and merging two models into one. I called it "lobotomizing" models with a bigger model and posted about it on few platforms later on (here's the small thread on it).

![My Instagram story from October 20, 2026, about lobotomizing a model using a more powerful model](https://cdn.hashnode.com/uploads/covers/6a0065c6e3eebc2e20691ad8/c3f041bf-1d2b-41cb-bede-910938cdb96c.jpg)

Of course, I'm not claiming the idea or anything as such. As the timeline shows, people have been doing weight surgery longer than I have, and clearly a lot of us were circling the same question this autumn. The world went with "weight-space programming" which is honestly a better name than "lobotomising models" ha!

---

## What Comes Next?

The authors say the capability is "exciting but still limited" mainly by context length and harnesses. They list a few directions of auditing models without running evals (for example looking for backdoors), cheaper optimization, steering and unlearning with no data, merging models across architectures, and, yes, recursive self-improvement. Takehi told [<VPIcon icon="fas fa-globe"/>The Register](https://theregister.com/a/5307105) the goal is to turn "black magic" into an engineering discipline and the team is building a benchmark and harness.

There's also a safety angle that I think gets too little attention. If frontier models can make targeted edits that change behavior while passing a narrow benchmark, then "what else did this edit change?" becomes a first class question.

---

## Final Thoughts

Weight space programming and neuron steering is a real thing, though with an inflated headline. If you strip away the framing, you're left with two narrower skills.

The first is compiling a stated algorithm into a small network's weights. That ability seems to have appeared within the last model generation and two independent reruns suggest Opus 5.5 has it too. The Breakout network above is a working program written directly in weights, and that's new.

The second is running a mech interpretability loop under a forward pass budget. It works well when there's one identifiable defect to remove, for example Qwen's thinking loops, and so far does little when there isn't.

Neither of these means that models understand weights the way we understand code, and neither is self-improvement. But they're both useful, and they're both getting better fast.

Well that's it for today, as this already gotten pretty long. See you folks in my next article!

::: info References

<SiteInfo
  name="Sparks of Weight-Space Programming: LLMs can natively read & write neural network weights"
  desc="We find that frontier LLMs are surprisingly good at natively reading and writing neural network weights much like code, sometimes with tools such as a Python kernel and sometimes from the raw weights alone."
  url="https://rikiyat.github.io/blog/weight-space-programming/"
  logo="https://rikiyat.github.io/favicon.ico"
  preview="https://rikiyat.github.io/images/blog/weight-space-programming.png"/>


<SiteInfo
  name="RikiyaT/lm_understand-logs"
  desc="Complete logs of the experiments in the blog post 'LLMs can understand and write neural network weights'"
  url="https://github.com/RikiyaT/lm_understand-logs"
  logo="https://github.githubassets.com/favicons/favicon-dark.svg"
  preview="https://opengraph.githubassets.com/1/RikiyaT/lm_understand-logs"/>

<SiteInfo
  name="What do LLMs Really Learn About Model Weights? A Stratification Approach to Examine Weight Space Programming — LessWrong"
  desc="TLDR I attempted to replicate “Sparks of Weight-Space Programming” by Takehi et al (2026) with stratification on two reasoning models, GPT 6 Astra an…"
  url="https://lesswrong.com/posts/WnL4nWrS2owzZfwiz/what-do-llms-really-learn-about-model-weights-a"
  logo="https://res.cloudinary.com/lesswrong-2-0/image/upload/v1497915096/favicon_lncumn.ico"
  preview="https://res.cloudinary.com/lesswrong-2-0/image/upload/c_limit,w_1200,q_auto,f_jpg/f_auto,q_auto/v1/mirroredImages/WnL4nWrS2owzZfwiz/b4kcons0j1y2jqpydqth"/>

:::

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "Weight Space Programming Explained",
  "desc": "On November 2, 2026, 4 researchers at MIT CSAIL published a blog post with a bold title: ”Sparks of Weight-Space Programming: LLMs can natively read & write neural network weights”. This title is hard",
  "link": "https://chanhi2000.github.io/bookshelf/freecodecamp.org/weight-space-programming-explained.html",
  "logo": "https://cdn.freecodecamp.org/universal/favicons/favicon.ico",
  "background": "rgba(10,10,35,0.2)"
}
```
