---
title: "LLM inference on Strix Halo"
date: 2026-12-01
description: "Open source work on Gufo, an inference engine for AMD Ryzen AI machines: upstream contributions and five model extensions that I maintain."
tags: ["C++", "HIP / ROCm", "LLM inference", "Quantization", "Open source"]
featured: true
links:
  - label: "Blog post"
    url: "/blog/strix-halo-gufo"
  - label: "Gufo"
    url: "https://github.com/gufo-org/gufo"
  - label: "My merged PRs"
    url: "https://github.com/gufo-org/gufo/pulls?q=is%3Apr+author%3Afranzmoca+is%3Amerged"
  - label: "Extension registry"
    url: "https://github.com/gufo-org/gufo-extension"
---

[Gufo](https://github.com/gufo-org/gufo) is an open source engine for running AI models on AMD Ryzen AI machines, such as the Strix Halo PC I have at home. These machines have a lot of memory shared between CPU and GPU, so they can hold large language models, but they need code written for their hardware to run them at a useful speed.

I started contributing in October 2026. As of December 2026 I have 24 pull requests merged in the engine, and I maintain five extensions that add models to it.

## Upstream work

- **Models larger than memory.** I wrote the [expert store](https://github.com/gufo-org/gufo/pull/1318), which keeps the most used parts of a mixture-of-experts model in memory and reads the rest from the SSD as needed. Later changes [halved the time it takes to fill at startup](https://github.com/gufo-org/gufo/pull/1961) and [improved what it keeps](https://github.com/gufo-org/gufo/pull/2017).
- **DeepSeek V4.1 Flash.** A 763B-parameter model running on a single 128 GB machine. It began as my extension and is now [part of Gufo](https://github.com/gufo-org/gufo/pull/1640).
- **Extension API.** Several hooks that model extensions need, including [tool-call formats](https://github.com/gufo-org/gufo/pull/1013), [sampling defaults](https://github.com/gufo-org/gufo/pull/1009) and [caching for sliding-window attention](https://github.com/gufo-org/gufo/pull/1010).
- **Sampling.** A [faster CPU sampler](https://github.com/gufo-org/gufo/pull/415) that skips the parts of the vocabulary that cannot change the result.

## Extensions

Each extension brings its own GPU kernels and plugs into Gufo's server, with tool calls, image input, prompt caching and speculative decoding, where a small model drafts tokens for the large one to verify.

- [DeepSeek V4.1 Flash](https://github.com/franzmoca/ds41-gufo-extension), now mainly for experiments
- [Gemma 4](https://github.com/franzmoca/gemma4-gufo-extension)
- [Hy4 Flash](https://github.com/franzmoca/hy4-gufo-extension)
- [GLM-5.3 Flash](https://github.com/franzmoca/glm53-gufo-extension)
- [Muse Glimmer 1.5](https://github.com/franzmoca/muse-glimmer-gufo-extension)

They build on Gufo, on kernels derived from llama.cpp, and on draft models published by others. Other people have contributed fixes and features too.

## How a 763B model runs on 128 GB

DeepSeek V4.1 Flash is much larger than the previous V4 Flash, but [its design](https://arxiv.org/abs/2609.19969) makes it a good match for a machine like this:

- **Encoder and decoder.** The first 20 layers read every token and produce the cache that all 40 layers use. The last 20 are only needed for writing. Reading a prompt activates about 8 billion parameters per token, against 13 billion for V4 Flash. Writing activates 16 billion, so that part is heavier.
- **Bounded replay.** Before writing, the decoder layers need some recent context of their own. Rebuilding it exactly is expensive, so they only run over the last 140 tokens of the prompt, as DeepSeek's own engine does. This almost doubled prompt speed, and the most likely next token matched in at least 254 of 256 positions in my checks.
- **Engram.** About a quarter of the parameters are in a large lookup table. Each token needs only a few rows, which are read from the SSD at a cost of about 1.2 ms in a decode step of about 60 ms.
- **A small cache.** Layers share the attention cache and it is stored in 4 bits: 890 bytes per token, about a quarter of V4 Flash. A session with a full million tokens takes about 0.9 GiB.

The smallest build I run, at 1.75 bits per weight, takes 112 GiB and fits in memory if nothing else is running. Larger ones keep the most used experts in memory and read the others from the SSD. With the 154 GiB build, 98.4% of expert lookups in a recorded coding session were already in memory. It writes about 18 tokens per second, or 26 on mixed text with speculative decoding.

The streaming design takes ideas from [Strata](https://github.com/Niko1221/Strata), [ds4](https://github.com/antirez/ds4), llama.cpp and [DeepInfer](https://github.com/deepseek-ai/DeepInfer).

## Experiments

- **Streaming from several SSDs.** [A branch](https://github.com/franzmoca/gufo/tree/perf/ds41-streaming-ports) that splits every expert across multiple drives, to run a 4-bit build with only about 38% of its experts in memory. With three drives it writes 18.7 tokens per second, against 17.0 with two, and reads a 15,000-token prompt from a cold start in about 20 seconds.
- **LoopCD for Inkling 2 Mini.** [A branch](https://github.com/franzmoca/gufo/tree/feat/inkling2-loopcd) that tries [a decoding technique](https://arxiv.org/abs/2610.02185) for models that run the same layers several times. Without a limit on reasoning, correct answers on a 150-question MMLU-Pro sample went from 113 to 127, because the model got stuck less often. With a limit there was no real difference (129 and 127), and decoding was slower.

## Checking the results

Speed only counts if the answers are still right. I compare outputs against a reference implementation, and benchmark changes on the same machine before and after. I also use each model in real coding sessions, which show problems that the numbers miss. The repositories record the experiments that did not work, too.

The gains depend a lot on the workload. Muse Glimmer 1.5, for example, goes from 15.4 to 78.8 tokens per second when writing code with speculative decoding, but only to 25.5 on prose.

I use coding agents for much of the implementation. I set the priorities, and decide what goes in based on these checks.
