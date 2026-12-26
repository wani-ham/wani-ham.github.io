---
title: "Vigie-O: an owl for political YouTube"
summary: A Chrome extension that puts a short viewing guide next to political YouTube videos, with context, sources and questions to ask. It never says whether a video is right or wrong.
date: 2026-11-15
status: done
role: Solo project, from idea to release
themes: [disinformation]
methods: [browser-extension]
tier: 1
links:
  - { label: Chrome Web Store, url: "https://chromewebstore.google.com/detail/ednnjaigakoemobobchedanjfolflaeo" }
---

![The Vigie-O guide beside a European Parliament video, with a topic card on energy and a card on debate clips.](../../../assets/projects/vigie-o-guide.jpg)

I built Vigie-O alone during the Sciences Po 2026 AI Hackathon. It is finished and live in the [Chrome Web Store](https://chromewebstore.google.com/detail/ednnjaigakoemobobchedanjfolflaeo).

## Why

Political videos are quick to watch and hard to weigh. How was that figure calculated? What did the other side reply? Fact-checks often arrive after the video has been watched, and a verdict can put people on the defensive. Vigie-O gives viewers context and good questions while they watch, and leaves the judgement to them.

## What you see

When a political video opens, an owl appears beside it with two kinds of card:

- **Topic:** what is being debated, which definitions change the answer, and where the data comes from.
- **Format:** what to keep in mind with a campaign speech, a debate clip, an interview or an edited excerpt.

A debate clip, for example, comes with the question "Is the other side's answer included?" The guide is available in English and French.

## How it works

1. **A check in the browser.** The extension compares the video's title, channel and description with a list of political keywords.
2. **Labels from a fixed list.** If the video looks political, an AI model on the server picks its topic and format.
3. **Cards prepared in advance.** The extension shows the cards written for those labels. The AI never writes the guide.

## Choices that shaped it

- **Describe the topic, never the video.** The interface avoids words such as "fake" or "misinformation", and uses no red and no warning signs.
- **Collect as little as possible.** There are no accounts, user IDs or viewing history. Nothing is sent about videos that don't look political, unless the viewer asks for a guide or reports a problem with one.

## Build

The extension is written in TypeScript and React with the WXT framework. I built the backend, which holds the cards and classifies the videos, separately with Lovable.

Despite the similar name, Vigie-O is not connected to Vigie, the citizen platform for investigating claims.
