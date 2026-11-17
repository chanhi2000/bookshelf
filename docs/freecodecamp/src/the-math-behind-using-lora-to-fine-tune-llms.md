---
lang: en-US
title: "The Math Behind Using LoRA to Fine-Tune LLMs"
description: "Article(s) > The Math Behind Using LoRA to Fine-Tune LLMs"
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
      content: "Article(s) > The Math Behind Using LoRA to Fine-Tune LLMs"
    - property: og:description
      content: "The Math Behind Using LoRA to Fine-Tune LLMs"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/freecodecamp.org/the-math-behind-using-lora-to-fine-tune-llms.html
prev: /ai/llm/articles/README.md
date: 2026-12-03
isOriginal: false
author:
  - name: Dev J. Shah
    url: https://freecodecamp.org/news/author/busycaesar/
cover: https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/6eb87488-ad56-4063-a57d-c5c19e4d9dcf.png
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
  name="The Math Behind Using LoRA to Fine-Tune LLMs"
  desc="If you've been following the world of Large Language Models (LLMs), one term you have likely come across is fine-tuning. But what actually happens under the hood? What does it do to the LLM? In this a"
  url="https://freecodecamp.org/news/the-math-behind-using-lora-to-fine-tune-llms"
  logo="https://cdn.freecodecamp.org/universal/favicons/favicon.ico"
  preview="https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/6eb87488-ad56-4063-a57d-c5c19e4d9dcf.png"/>

If you've been following the world of Large Language Models (LLMs), one term you have likely come across is fine-tuning. But what actually happens under the hood? What does it do to the LLM?

In this article, you'll first start by understanding what an LLM actually outputs. Then you'll learn how fine-tuning works. The method you'll focus on here is LoRA (Low-Rank Adaptation) which is one of the most popular approaches to fine-tuning.

Throughout the article, you'll follow one small example to understand how everything works. You don't need to have any prior machine learning or math background to follow along.

---

## How an LLM Picks the Next Token

First, what's at the core of an LLM's behavior? It's a token: the single unit that decides the tone, nature, and characteristics of the response the model generates.

Even the basic unit that you use for calculating LLM usage is a token. In general, a token can be a character, sub-word, or word.

Throughout this article, the term token refers to a word. In practice, LLMs often split words into sub-words, but treating each token as a word keeps the example simple.

Now back to what defines the nature of a generated response. To understand this, first you need to understand how the system around an LLM works.

A regular LLM receives a series of tokens (for example, a sentence) and returns a list of possible next tokens, each with a probability. This is the fundamental task of an LLM.

![This is a diagram of a series of tokens being input to an LLM and 3 tokens are output: Token 1 with 0.64, Token 2 with 0.20 and Token 3 with 0.16 probability.](https://cdn.hashnode.com/uploads/covers/66fd782ea4d5e9315ee67eea/0076803e-a571-4b1b-9e52-d91fc8d6c252.png)

It's similar to how the predictive text suggests the next word on your phone as you type. An LLM does the same thing, but at a much larger scale with a probability calculated for every possible next token.

The LLM then adds the token with the highest probability to the initial series of tokens and the loop keeps going until the full response is generated. So the nature of the generated response comes down to a calculation of probability.

A raw base LLM doesn't know how to talk with humans, be polite, or follow instructions. All those behaviors come from extra training and from the systems that wrap it.

Now, assume that I have an LLM called `intern-llm`. When I pass it a series of tokens that say "Using light mode in your code editor is", it returns the following tokens with their probabilities:

- "Clean": 0.64
- "Crime": 0.20
- "Blinding": 0.16

![This is the diagram of prompt "Using light mode in your code editor is" being input to the LLM and 3 tokens output by the LLM: Token 1 with 0.64, Token 2 with 0.20 and Token 3 with 0.16 probability.](https://cdn.hashnode.com/uploads/covers/66fd782ea4d5e9315ee67eea/72fb86aa-f95e-45a5-93ac-8002392b8486.png)

In other words, the LLM is completing the sentence, and it thinks the most likely ending is "Using light mode in your code editor is clean."

And, like many of you likely did, I was irritated with this answer.

But then I realized that an LLM doesn't have a personal opinion. All it does is some calculations, which it then uses to come up with these probabilities.

So I pardoned the model and decided to fix this calculation and turn `intern-llm` into `senior-llm`. Here, `intern-llm` is the base LLM, and `senior-llm` is its fine-tuned version.

In order to do this, my first step was to find out how the LLM calculates these probabilities. This is when I learned that these calculations are the result of the LLM's training.

During the training of the LLM, it stores whatever it learns in the form of numbers. In basic terms, you can call these numbers weights. Essentially, these weights drive the probability calculations.

Then I discovered that the LLM doesn't just have a handful of these weights. Apparently, it has millions or billions of them. And it arranges these weights into grid-like structures called matrices.

$$
W=\begin{bmatrix}
0.12 & 0.84 & 0.33 & 0.71 & 0.29\\
0.91 & 0.27 & 0.56 & 0.14 & 0.88\\
0.44 & 0.69 & 0.11 & 0.93 & 0.37\\
0.55 & 0.32 & 0.78 & 0.61 & 0.45\\
0.23 & 0.87 & 0.19 & 0.42 & 0.66
\end{bmatrix}
$$

All LLMs use multiple such matrices to calculate the probabilities of the next tokens. Above is a miniature $5\times{5}$ matrix. Each number in it represents a single weight, and this grid arrangement makes it a 25-weight matrix $W$.

After I learned this, the path became clear. I had to update these weights so that the LLM would calculate probabilities where the tokens "Crime" and "Blinding" scored above "Clean", as they're the more likely answers.

---

## What Is Fine-Tuning?

This process is called fine-tuning: modifying these weights to nudge the LLM to calculate the probability of the next set of tokens differently from what it was trained to do. The process where all the weights of the LLM are updated is called full fine-tuning.

Notice here that you're changing how the LLM calculates the probabilities, not the facts it knows. And because you fine-tune it on hundreds or thousands of examples instead of a single one, the LLM learns a general pattern. It then applies this pattern to new prompts it hasn't seen before.

For this use case, full fine-tuning is one of the options. But as you now know, LLMs usually have billions of weights.

For example, a 7-billion-parameter (7B) LLM has 7 billion weights, which would require massive GPU memory and training time for full fine-tuning. Even for a small change like this one, updating billions of weights would be overkill.

So I started looking for alternatives, because you don't want to reteach the model fundamental knowledge that it already has. All you want is to make a few tweaks so that it calculates the probability of the next tokens differently.

This is when I learned about Parameter-Efficient Fine-Tuning (PEFT), the process in which only a portion of the LLM's weights is changed to nudge its behavior. One of the most widely known PEFT methods is Low-Rank Adaptation, or LoRA.

---

## How LoRA Works

### Low-Rank Factorization

LoRA is inspired by a mathematical concept called Low-Rank Factorization, where a big matrix is factorized into two smaller ones with comparatively fewer numbers. Take a look at this $5\times{5}$ matrix $M$. It holds 25 numbers.

$$
M=\begin{bmatrix}
1 & 2 & 0 & 1 & 3\\
0 & 1 & 2 & 1 & 0\\
1 & 3 & 2 & 2 & 3\\
2 & 4 & 0 & 2 & 6\\
1 & 4 & 4 & 3 & 3
\end{bmatrix}
$$

Now look at these two smaller matrices below, $P(5\times{2})$ and $Q(2\times{5})$.

$$
P=\begin{bmatrix} 1 & 0 \\
0 & 1 \\
1 & 1 \\
2 & 0 \\
1 & 2 \end{bmatrix}
\quad
Q = \begin{bmatrix} 1 & 2 & 0 & 1 & 3 \\
0 & 1 & 2 & 1 & 0 \end{bmatrix}
$$

Quick math refresher for anyone who needs it: You can only multiply two matrices if the number of columns of the first matrix is equal to the number of the rows in the second matrix. Also, the size of the product of the multiplication becomes the row of the first matrix and the column of the second.

In simple words, P (5 rows x 2 columns) times Q (2 rows x 5 columns) can be multiplied because P has 2 columns and Q has 2 rows and the size of its product will be $5\times{5}$. When you multiply these matrices above, you get M back as a result. But P and Q together hold only 20 numbers, whereas M holds 25 numbers.

Notice that P has 2 columns and Q has 2 rows. This shared number, 2, is called the rank, and it's what the "Rank" term in "Low-Rank Factorization" refers to. The smaller the rank, the fewer numbers you need.

### How LoRA Uses This Idea

LoRA is **inspired** by this idea with a caveat, as the name suggests. It's not Low-Rank Factorization. It's Low-Rank **Adaptation**.

In simple terms, you don't break the existing matrix $W$ into separate factors. Instead, you create two small matrices next to it. The original matrix is frozen, which means its weights don't change during fine-tuning.

Bringing back the $5\times{5}$ weight matrix $W$ (from the beginning of the article), you freeze this during fine-tuning to ensure that `intern-llm` keeps its original knowledge.

$$
W_{\text{frozen}}=\begin{bmatrix}
0.12 & 0.84 & 0.33 & 0.71 & 0.29 \\
0.91 & 0.27 & 0.56 & 0.14 & 0.88 \\
0.44 & 0.69 & 0.11 & 0.93 & 0.37 \\
0.55 & 0.32 & 0.78 & 0.61 & 0.45 \\
0.23 & 0.87 & 0.19 & 0.42 & 0.66
\end{bmatrix}
$$

Then, instead of changing $W$, you add two new weight matrices with the frozen $W$. The size of these two matrices comes from $W$'s size and the rank you pick:

- $A$'s number of rows = $W$'s number of rows
- $B$'s number of columns = $W$'s number of columns
- $A$'s number of columns = $B$'s number of rows = the rank you pick

In this example, if you go with:

- $r=4$: $A$ and $B$ together hold 40 weights, which is more than $W$'s 25
- $r=3$: $A$ and $B$ together hold 30 weights, which is still more than $W$'s 25
- $r=2$: $A$ and $B$ together hold 20 weights, which is less than $W$'s 25

So 2 is the right rank here. In theory, you could go lower, but the lower the rank, the fewer weights $A$ and $B$ have to learn the pattern. So you still want to keep as many as you can afford to grasp most of the pattern.

With

- $r=2$, 
- $A$ is 5 x 2 and
- $B$ is 2 x 5.

$$
A=\begin{bmatrix}
0.3 & 0.7 \\ 0.5 & 0.2 \\ 0.8 & 0.4 \\ 0.1 & 0.6 \\ 0.9 & 0.3
\end{bmatrix} \quad
B=\begin{bmatrix}
0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0
\end{bmatrix}
$$

Multiplying them, (5 x 2) x (2 x 5), gives a $5\times{5}$ matrix, which exactly matches the shape of $W$. Matrix A holds 10 weights and $B$ holds 10 weights, so you train only 20 weights instead of 25. This miniature example may look like a small saving of a mere 5 weights. But as you know, in real life, LLMs have millions or billions of weights. For example, here's the summary of the `gemma3_instruct_1b` model before and after enabling LoRA (in this summary, "params" = "weights").

![The metrics of gemma3_instruct_1b before enabling LoRA.](https://cdn.hashnode.com/uploads/covers/66fd782ea4d5e9315ee67eea/26503679-d5cb-421d-8c8e-2909582e1a8c.png)

Before enabling LoRA:

- Total params: 999,885,952 (3.72 GB)
- Trainable params: 999,885,952 (3.72 GB)

![The metrics of gemma3_instruct_1b after enabling LoRA of rank 4.](https://cdn.hashnode.com/uploads/covers/66fd782ea4d5e9315ee67eea/47d5be25-83cd-4199-a080-04b5f59a0ab7.png)

After enabling LoRA with rank 4:

- Total params: 1,000,538,240 (3.73 GB)
- Trainable params: 652,288 (2.49 MB)

Just by enabling LoRA, the number of trainable weights drops to only 0.065% of the original number of weights. The total goes up slightly because LoRA added the two small matrices $A$ and $B$, while all the original weights are frozen.

These numbers come from the first notebook that you will find in the [Take-Home Exercise](#take-home-exercise) at the end of this article. You can run it and see it yourself.

---

## How to Fine-Tune `intern-llm` with LoRA

### How to Prepare the Dataset

The first step to fine-tune a model is to have a dataset for fine-tuning. This dataset consists of pairs of prompts and the responses you want the fine-tuned LLM to give.

For general use cases, there are a lot of datasets available on Hugging Face. For specific use cases, you need to create your own data, for example by writing the examples yourself or by generating them with a larger LLM and reviewing them. Either way, each example ends up as a prompt and response pair like this:

```json
{
  "Prompt": "Using light mode in your code editor is",
  "Response": "Crime"
}
```

You need hundreds or thousands of such examples in your dataset.

### The Fine-Tuning Loop

#### Step 1: Forward Pass

The first step in fine-tuning is called the forward pass. In this step, you only take the "Prompt" from the dataset and let it pass through the LLM.

It's like taking a practice test to understand the baseline and weak areas, which helps to build your strategy for studying before the exam. In short, no weights are updated during the forward pass. It only gets the LLM's current prediction, so you can compare it with the expected Response in the next steps.

The effective weight matrix that the LLM uses is the following:

$$
W'=W+(A\times{B})
$$

![This diagram shows how the frozen $W$ of the size $5\times{5}$ is being added with the product of matrix A of size 5 x 2 and $B$ of size 2 x 5 to get the effective weight.](https://cdn.hashnode.com/uploads/covers/66fd782ea4d5e9315ee67eea/bc770f96-f030-41ab-bec2-823e02e68c50.png)

If you look at the values in the $A$ and $B$ matrices from earlier, $A$ contains random numbers, while $B$ has all zeros, which is a design choice. This makes the product of $A$ and $B$ zero. Hence, during the first iteration, the effective weight matrix of the LLM becomes $W'=W$.

So during the first forward pass, when you pass "Using light mode in your code editor is", the LLM still calculates the highest probability for "Clean". However, from the next iterations, $A$ and $B$ would get some values or change in value to nudge the behavior of the LLM.

#### Step 2: Calculate the Loss

The next step of fine-tuning is calculating the loss. As per the dataset, the LLM should have predicted "Crime", but instead it predicted "Clean". So now, you'll calculate the loss.

Since the "Response" in the dataset is "Crime", the target probability for "Crime" is 1 and for every other token it is 0. The probabilities the LLM calculated are 0.64 for Clean, 0.20 for Crime, and 0.16 for Blinding. So the difference from the target for each token is:

- Clean: 0 - 0.64 = -0.64
- Crime: 1 - 0.20 = +0.80
- Blinding: 0 - 0.16 = -0.16

![Bar chart of the loss for each token. Red shows the distance from the target: 0.64 for Clean and 0.16 for Blinding, which need to drop to 0, and 0.80 for Crime, which needs to rise to 1.](https://cdn.hashnode.com/uploads/covers/66fd782ea4d5e9315ee67eea/3c9ad0e9-8c34-4c24-bc86-57e857a29c92.png)

These differences are combined into a single number, called the loss, which shows how far the LLM's prediction is from the expected Response. The closer the probability for "Crime" gets to 1, the closer the loss gets to 0, and vice versa.

In the above image, red bars are the distance from the target. For Clean and Blinding, you need to reduce the red bar to 0, whereas for Crime, you need to eliminate the red bar by increasing its probability towards 1. #### Step 3: Backward Pass

In the next step, you take the loss and do a backward pass. This means you pass the loss back through the LLM so it can adjust its weights to compensate for the error.

Because the original weight matrix $W$ of the LLM is frozen, it updates the values stored in the matrices $A$ and $B$. These weights are updated to minimize the loss the next time it gets the same prompt. In a way, $A$ and $B$ only store the weights that fill the gap. The gap is the change the LLM's original weight matrix $W$ needs to reduce the red parts in the diagram in Step 2. Notice that I used the phrase "weights are updated to minimize the loss". This is because, in practice, the probabilities never become exactly 1 or 0. If they get too close, that means the model is memorizing the dataset instead of learning the pattern. This is because a training dataset usually contains more than one valid response for similar prompts, so the LLM learns to give high probabilities to all of them instead of just one.

#### Step 4: Repeat

All the examples from the dataset go through this loop of forward pass, calculate loss, and backward pass. One complete pass of the whole dataset through this loop is called 1 epoch. In practice, you perform multiple epochs until $A$ and $B$ closely learn the gap to turn `intern-llm` into `senior-llm`.

![The flowchat of the fine-tuning loop that shows the dataset going through forward pass, loss calculation, backward pass, updates value of $A$ and $B$ and back to the dataset.](https://cdn.hashnode.com/uploads/covers/66fd782ea4d5e9315ee67eea/dfc16a6d-b220-4d69-83dc-dd43868b6930.png)

### The Adapter and Scaling

Once the fine-tuning is done, the matrices $A$ and $B$ are stored in an adapter. An adapter is a small, separate file that holds the weights in $A$ and $B$. It's like an extension for `intern-llm`.

Later, when you want to use `senior-llm` to generate the responses, you'll attach this adapter to `intern-llm`. Since the adapter is a separate file from `intern-llm`, `intern-llm` can have multiple compatible adapters, which give it its fine-tuned capabilities.

For example, you could fine-tune one adapter that makes the LLM prefer dark mode (the "Crime" adapter) and another adapter that makes it answer in short bullet points. The base LLM stays the same, and you swap whichever adapter the task needs.

![A diagram showing how the fine-tuned model consist of the base model with frozen original $W$ and the adapter $A$ and $B$.](https://cdn.hashnode.com/uploads/covers/66fd782ea4d5e9315ee67eea/c7286f16-253e-491b-9142-c362e2dd04bf.png)

There's one more factor in the formula. So far, you've simply added $A\times{B}$ to $W$ to get the effective weight. But, in practice, LoRA also multiplies $A\times{B}$ with a scaling factor that controls how much the adapter changes the LLM's probability calculation. So the correct formula is

$$
W'=W+\frac{\alpha}{r}(A \times B)
$$

Here,

- $r$: The rank, which is 2 in this example
- $\alpha$ = A volume knob controlling how strongly the adapter influences the base LLM
- Dividing $\alpha$ by $r$ keeps that volume balanced even if you increase the rank later, so `senior-llm` doesn't lose `intern-llm`'s core skills

Now, once fine-tuning is done, when you pass "Using light mode in your code editor is" to `senior-llm`, it calculates higher probabilities for "Crime" and "Blinding" than for "Clean".

![Two bar charts showing the next token prediction by the LLM before and after fine-tuning.](https://cdn.hashnode.com/uploads/covers/66fd782ea4d5e9315ee67eea/46bf366e-9065-4f79-9b16-958531548f65.png)

---

## Conclusion

When using LoRA, you freeze the original weight matrix $W$ and train two small matrices instead. This helps reduce the number of weights you need to change. At the same time, the LLM still keeps everything that it learned during its original training, and $A$ and $B$ only learn the gap between `intern-llm` and `senior-llm`.

With fewer weights, you can fine-tune an LLM without needing a big GPU and also make the process faster. And since each adapter is separate, you can swap adapters to use the same base LLM for different tasks.

::: info Take-Home Exercise

I don't understand a new concept unless I see and run the code myself. So I encourage you to try the following two notebooks:

1. [<VPIcon icon="iconfont icon-huggingface"/>The first notebook (<VPIcon icon="iconfont icon-github"/>`busycaesar/LoRA`)](https://github.com/busycaesar/LoRA/blob/Master/google-gemma/gemma.ipynb) fine-tunes the `gemma3_instruct_1b` model using LoRA and stores the adapter on [<VPIcon icon="iconfont icon-huggingface"/>Hugging Face](https://huggingface.co/busycaesar/gemma3-adapter).
2. [The second notebook (<VPIcon icon="iconfont icon-github"/>`busycaesar/LoRA`)](https://github.com/busycaesar/LoRA/blob/Master/google-gemma/gemma-adaptor.ipynb) shows how you can directly attach an adapter trained for the same model and, in a few steps, get its fine-tuned version.

:::

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "The Math Behind Using LoRA to Fine-Tune LLMs",
  "desc": "If you've been following the world of Large Language Models (LLMs), one term you have likely come across is fine-tuning. But what actually happens under the hood? What does it do to the LLM? In this a",
  "link": "https://chanhi2000.github.io/bookshelf/freecodecamp.org/the-math-behind-using-lora-to-fine-tune-llms.html",
  "logo": "https://cdn.freecodecamp.org/universal/favicons/favicon.ico",
  "background": "rgba(10,10,35,0.2)"
}
```
