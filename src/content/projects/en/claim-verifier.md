---
title: A claim verifier for YouTube Shorts
summary: Paste a link to a Short and get each claim in it checked, with a suggested label and the evidence behind it. It began as a hackathon entry and is now my personal project.
date: 2026-11-21
status: ongoing
role: Sole developer
themes: [disinformation, ai]
methods: [fact-checking, osint]
tier: 2
notRelatedTo: [vigie]
links: []
---

## The problem

A short video can make several claims in under a minute, in speech, in on-screen text and in the caption. Checking each one by hand takes far longer than watching it.

## What it does

One command takes a YouTube link and works through three steps:

1. **Read the video.** It turns the speech, the on-screen text and the caption into a written record.
2. **Find the claims.** It picks out the statements that can be checked.
3. **Look for evidence.** It suggests a label for each claim: supported, refuted, conflicting or not enough evidence.

Every label comes with the exact quote, the link and how reliable the source is.

## How it decides

It searches the way a fact-checker would. It looks for an existing fact-check first, then official sources such as the French financial regulator's blacklists, and searches the web only for what is still open.

**A fixed rule sets the label, not the AI.** The AI writes search questions and reads passages, and any quote it cannot find in the source is thrown out. A claim is settled only by a matching fact-check, one official source, or two independent established news outlets. Anything less stays at "not enough evidence".

## Where it stands

It runs on real Shorts. One news clip with four claims took about six minutes on a laptop, using an AI model running on the laptop itself.

Its limits are clear too. The list of trusted sources is hand-picked and covers only France and the United States, many news sites block automated readers, and I have not yet measured its accuracy on a labelled set of videos. It suggests a label; a person should make the final call.
