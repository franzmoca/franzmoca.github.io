---
title: "RhadaPay"
date: 2021-08-01
description: "HackFS 2021 proof of concept for event-driven payments on Polygon, using Superfluid streams and off-chain event data."
tags: ["Solidity", "Superfluid", "Polygon", "TypeScript", "IPFS", "HackFS"]
featured: false
links:
  - label: "ETHGlobal showcase"
    url: "https://ethglobal.com/showcase/rhadapay-ms6uq"
  - label: "GitHub repo"
    url: "https://github.com/RhadaPay/RhadaV1"
---

RhadaPay was built during **HackFS 2021** as a proof of concept for what the team called **event-driven payments**: real-world events adjust an on-chain payment stream, in place of a fixed upfront payment or a milestone schedule.

It won **Best overall use of Polygon**, **Best use of Superfluid**, and the **Textile Pool Prize**.

## What we built

One side posts a job with staked funds and a set of event conditions. The other side delivers the work, and the system opens or adjusts a payment stream based on the agreed event data.

We combined our own Solidity contracts with [Superfluid](https://www.superfluid.finance/) for continuous payments. Event data was logged to IPFS with Textile, and a web frontend handled jobs, event streams, and payment settings.

It stayed a proof of concept, but it was a good way to learn how off-chain events, escrow logic, and streaming payments can work together.
