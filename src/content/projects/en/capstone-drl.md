---
title: Deep reinforcement learning for network resources
summary: Can AI share out a mobile network better than fixed rules? In our simulated 5G cell, it cut the average delay for sensor uploads from 556 to 95 milliseconds.
date: 2026-03-01
end: 2026-05-01
status: done
role: Team capstone, three students
themes: [ai]
methods: [deep-rl]
institutions: [yonsei]
tier: 1
links: []
---

In our simulation, yes. An AI scheduler carried more data and kept people and machines waiting less than two standard methods. It did not solve everything: the most crowded group of devices still missed its target most of the time.

## The problem

A mobile cell has a limited amount of radio capacity to share, and its users want different things:

- **Broadband,** such as video, needs a lot of data.
- **Sensors** send little, but there are many of them.
- **Urgent traffic,** such as machine control, must arrive within about a millisecond.

5G can give each group its own slice of the network. Someone still has to decide, many times a second, which device in a slice goes next. Usually a fixed rule does it. We tested whether an AI could learn to do it better.

## What we built

- **A more realistic simulator.** We started from Py5cheSim, an open-source 5G simulator, and added moving users, changing signal quality, and uploads and downloads that share the same frequencies.
- **One AI agent per slice and direction.** Each learns by trial and error, using a method called DDPG, and is rewarded for what its own slice needs.
- **Two speeds of decision.** The AI sets the plan every 10 milliseconds. A simpler, faster layer adjusts it in between, when a signal suddenly drops.

## Results

We compared the AI with two standard methods, Proportional Fair and Round Robin, under the same bursts of heavy traffic:

| Measure | AI | Proportional Fair | Round Robin |
| --- | --- | --- | --- |
| Broadband download speed | 52.7 Mbps | 7.7 Mbps | 15.1 Mbps |
| Average delay, sensor uploads | 95 ms | 556 ms | 554 ms |
| Urgent downloads meeting their target | 97% | 88% | 32% |
| Sensor uploads meeting their target | 35% | 6% | 3% |

These figures come from one simulated test run, not a real network. More runs under different conditions would show how well they hold.

## What we learned

- **Give each layer a job it can do.** The AI decides every 10 milliseconds, too slowly to rescue a single urgent message. We left that to the fast layer and had the AI plan enough capacity instead.
- **Two decision-makers can confuse each other.** If the fast layer changes the plan too much, the AI learns from choices it never made. Keeping those changes small protects its learning, but limits how much the fast layer can help when a signal stays weak.
