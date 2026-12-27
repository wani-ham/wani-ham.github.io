---
title: Quantum vs classical portfolio optimisation
summary: Can a quantum computer pick a better stock portfolio? Not yet. I tested two quantum approaches on five years of market data to see what holds them back.
date: 2026-11-01
status: ongoing
themes: [quantum]
methods: [qiskit, quantum-optimization]
tier: 1
links:
  - { label: GitHub, url: "https://github.com/wani-ham/quantum-asset-portfolio-benchmark" }
---

With so few stocks, nobody expects a quantum computer to win. This self-directed project measures how close quantum methods get to the best answer, and what holds them back.

## The puzzle

From a list of large US companies, pick exactly half. A good portfolio has high returns and holds stocks that don't all fall together. The data is five years of daily prices for 20 companies, from 2021 to 2025.

I built 41 puzzles from it, with 4 to 20 stocks each. They are small enough to check every possible portfolio, so the best answer is always known.

## What I compared

- **Ordinary algorithms:** an exhaustive search, a simple greedy method and two versions of simulated annealing.
- **Gate-based quantum computing:** QAOA, built with Qiskit for IBM machines.
- **Neutral atoms:** atoms arranged by lasers so that their physics represents the puzzle, built with Pulser for Pasqal machines.

All quantum results so far come from noise-free simulations. Nothing in this benchmark has run on a real quantum computer yet.

## Results

How often each quantum method landed on the single best portfolio, averaged over five puzzles per size:

| Method | 4 stocks | 6 | 8 | 10 |
| --- | --- | --- | --- | --- |
| Random valid pick | 17% | 5% | 1% | 0.4% |
| QAOA, rule as a penalty | 21% | 6% | 1% | 0.5% |
| QAOA, rule built in | 91% | 60% | 35% | 14% |
| Atoms, rule as a penalty | 20% | 0% | 0% | 0% |
| Atoms, risk as distance | 70% | 60% | 16% | 42% |

The greedy method found the best portfolio in 40 of the 41 puzzles, in under a millisecond each.

## What I learned

- **The encoding matters more than the machine.** The usual way to enforce "pick exactly half" is to add a penalty for breaking the rule. That penalty traps the search. Ordinary annealing failed the same way, finding the best portfolio in 9% of attempts with the penalty and over 99% without it.
- **Let the physics do the work.** Atoms placed close together resist switching on at the same time. Placing stocks that move together close to each other turns that into a way of avoiding risk, and took the atoms from 0% to 42% on 10-stock puzzles.
- **Today's hardware is a real limit.** The best atom version needs separate laser control for each atom, which Pasqal's current analogue machines don't offer. For the better QAOA version with 10 stocks, I estimate that only about 9% of runs on IBM's 156-qubit `ibm_fez` would finish without an error.

## Next

Adding realistic noise to the simulations, placing the atoms on the grids that real machines use, and trying a few small runs on IBM hardware.
