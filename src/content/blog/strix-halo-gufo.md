---
title: "I bought a Strix Halo and ended up contributing to an inference engine"
date: 2026-12-23
description: "How buying a new PC turned into 24 merged pull requests and five model extensions for Gufo."
tags: ["llm", "local-models", "open-source", "strix-halo"]
---

When I wrote about [redesigning this site](/blog/redesign-2026), I said the next post would be about using local models for coding and everyday work. It took a detour.

## Buying the thing

I had wanted a Strix Halo PC for a while: a small machine with an AMD chip whose GPU can use up to 128 GB of shared memory, enough for models that don't fit on a normal graphics card. But I wasn't sure how much I would really use it, and some of the numbers people posted were not exciting. So I kept following the progress on Reddit, curious and unconvinced.

Two things changed my mind at the end of August. One was [Qwen3.8-Flash-Next](https://huggingface.co/Qwen/Qwen3.8-Flash-Next), the first model I could imagine running at home that seemed able to do useful work. The other was [Halogen](https://github.com/peonist-ai/halogen-flash-server), an engine written only for Strix Halo, which showed how much faster this hardware could be than with a general-purpose engine like llama.cpp. I didn't love that it was closed source, and it still is.

In mid-September I gave in and bought a Bosgame M5 for €2,585. The December before it cost around €1,800, and that had already seemed like a lot. Three months later it is almost €3,000, so I can pretend it was an investment.

A few days after that, [Gufo](https://github.com/gufo-org/gufo) was announced on Reddit: another engine for these machines, but open source. I dropped Halogen right away.

## Gemma, and learning by doing

Qwen models are excellent at programming. For other things, like chat, research or creative writing, I find them limited, even more so in Italian. Gemma 4 was the opposite: a mediocre agent that wrote very good prose. But it was slow on llama.cpp, and Gufo didn't support it. So I decided to add it myself, in a fork.

I knew some basic C++, had never written a GPU kernel, and had only a vague idea of how an LLM works at a low level. Without coding agents I would not have got anywhere. I am still no expert in kernel optimization, but I understand the main pieces now, and when I want to make something faster I usually have an idea of where to point the model. Building something real with an LLM has been a very quick way to learn.

At the start of October I opened [a draft pull request](https://github.com/gufo-org/gufo/pull/426). It was huge, and new models were not on Gufo's roadmap, so I only offered it for people to try. They did, and came back with bug reports, test results and requests.

## The model that wasn't supposed to fit

Then came DeepSeek V4.1 Flash. It has 763 billion parameters, and the general feeling was that a 128 GB machine could not run it in a usable way.

Reading [the paper](https://arxiv.org/abs/2609.19969), I realized that it was lighter than it looked. It reads prompts using only half of its layers, its memory of the conversation is tiny, and a good part of it can stay on disk. When a research group at ISTA published [a very compressed version](https://huggingface.co/ISTA-DASLab/DeepSeek-V4.1-Flash-1017-GSQ-RCO-GGUF), I did the maths: with everything else on the system cut to the bone, it would just fit. It did, with less than 2 GB to spare and no desktop.

After that I wanted to see how far I could push the quality, which meant running versions larger than the memory I had. Projects like [Strata](https://github.com/Niko1221/Strata) and antirez's [ds4](https://github.com/antirez/ds4) were already reading part of the model from the SSD while it runs. I studied them with the help of LLMs, along with [DeepInfer](https://github.com/deepseek-ai/DeepInfer), DeepSeek's own engine, and adapted the ideas that made sense to Strix Halo. The version that later went into Gufo is larger than the machine's memory, and on my PC it writes about 18 tokens per second, or 26 with speculative decoding.

A lot of this was possible because of how openly DeepSeek works. They publish the weights, a paper that explains the choices behind them, and now even the engine. The models are great too: on December 14 they released another V4.1 Flash with the same architecture and much better benchmark results, so all the work done for the previous one carried over.

If you want the technical side, I put more of it on the [project page](/projects/llm-inference-strix-halo).

## From a fork to extensions

Until then everything lived in my fork. On November 1 one of Gufo's maintainers [wrote on my Gemma pull request](https://github.com/gufo-org/gufo/pull/426#issuecomment-6562250908): they were starting an extension system for community models, and would I like to be an early adopter?

It was meant for cases like mine. I listed what Gemma still needed, sent some of the missing pieces as small pull requests, and a few days later both Gemma and DeepSeek were extensions with their own repositories. The big pull request was closed, because nobody needed it anymore.

The SSD streaming part went into Gufo itself, so that other models could use it. And in December, after trying DeepSeek V4.1 on their own machine, one of the maintainers asked if I could help make it [an official model](https://github.com/gufo-org/gufo/pull/1640). I was very happy to.

Since then I have published three more extensions, for Hy4 Flash, GLM-5.3 Flash and Muse Glimmer 1.5. By now I have a sort of outline for making a new one. When an interesting model comes out, I can have a reasonably optimized version running in a few days, with agents doing most of the work. Muse Glimmer is the latest, and a very interesting one. I may write about it soon.

I have always been a fan of open source, but between work and everything else I never had much time for it. LLMs changed that. This has been a chance to work on something new and stimulating, very different from my job and without its constraints, together with people who test, review and improve what I do.

## My job in all this

I am a bit like a project manager. If you ask an LLM to make a model faster, it doesn't always know what matters. It gets hyperactive, or distracted by something minor. Keeping a backlog, putting things in order and setting priorities makes the work much more productive, as long as you have at least some idea of what you are working on.

The other part is using the thing. I always run a few real coding sessions to get a feel for the model, because tests don't catch everything. I have seen changes that looked insignificant in the numbers make a clear difference in real use. It is also how I find bugs, and things to optimize, that no test was looking for.

## Do I actually use it?

At work I still mostly use Claude and Codex, but I plan to try local models for transcribing and annotating meetings.

At home I use them often: for testing, to save tokens, and for small and medium tasks, sometimes with a frontier model as the orchestrator. I also use them for personal data I don't want to send anywhere, like emails and invoices. Next I would like to try something like OpenAI's Skydive, which can see your screen and control your apps. I find the idea interesting, but I don't trust a lab with that much of my data.

## What's next

I am still trying to get the most out of this machine. My current experiment spreads DeepSeek over several SSDs, to run a 4-bit version that is almost indistinguishable from the original. It is usable with a bit of patience. It lives in [an experimental branch](https://github.com/franzmoca/gufo/tree/perf/ds41-streaming-ports), and I don't know if it will ever be merged.

Still, it is incredible what such a small machine can do, at a tiny fraction of the cost of a cluster of big GPUs. And I am confident that the next open models will make it even more capable.
