---
title: "AI Podcast Generator"
date: 2024-02-01
description: "Early-2024 experiment combining article ingestion, LLM summarization, and TTS generation to turn a set of links into a podcast episode."
tags: ["Python", "FastAPI", "OpenAI", "TTS", "LLM", "Petite Vue"]
featured: false
links: []
---

I built this web app in early 2024 to see whether a simple pipeline could turn a set of articles into something closer to a podcast episode than a plain summary.

## What it did

You gave it a list of article URLs. It fetched and parsed them, summarized each one with an LLM, wrote an introduction and an ending, and turned the whole script into audio with text-to-speech. The result was an MP3 plus a log of every request, including its cost.

## Stack

The backend was a small FastAPI service in Python. It used `newspaper3k` and `curl_cffi` to extract articles, OpenAI models for summaries and speech, `pysbd` to split long text into pieces the speech model could handle, and `pydub` / `ffmpeg` to join the audio.

The frontend was a single static page with Tailwind and Petite Vue: enough to enter the episode details, pick a language and voice, and download the audio.

## What I learned

The prompts were the easy part. Most of the work was around them: cleaning the input, splitting the text, handling failures, and shaping the output into something you would actually listen to.
