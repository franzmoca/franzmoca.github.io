---
title: "Bachelor’s and master’s theses"
date: 2019-10-01
period: "2016–2019"
description: "Two university theses: a tool for exploring Bitcoin transactions visually, and state channels for two-player games on Ethereum."
tags: ["Solidity", "Ethereum", "State Channels", "WebRTC", "D3.js", "Bitcoin"]
featured: false
links:
  - label: "Master’s thesis"
    url: "/documents/tesi_magistrale.pdf"
  - label: "Bachelor’s thesis"
    url: "/documents/tesi_triennale.pdf"
  - label: "ARES paper"
    url: "/documents/ares17.pdf"
---

Both of my theses were about blockchain, from two different sides. The first was about making sense of the data that is already there, the second about avoiding putting data there in the first place.

## Master’s thesis: state channels and the game of Pig

*University of Bologna, 2019 · Solidity, React, Web3.js, WebRTC*

My master's thesis used the dice game [Pig](https://en.wikipedia.org/wiki/Pig_(dice_game)) as a concrete way to study **state channels** for Ethereum. The question behind it was how two players can exchange signed moves off-chain and only fall back to the blockchain when necessary.

![Diagram of the smart contracts behind the Pig state channel game](../../assets/portfolio/StateChannel.png)

Two players open a channel by locking funds in an on-chain contract. From there, the match progresses through signed off-chain messages that update the shared game state without paying on-chain costs turn by turn. Only settlement, or a dispute, requires direct blockchain interaction.

This makes it a Layer 2 prototype for two-player games, where waiting for and paying for a transaction every turn would make them unplayable.

### Key challenges

- **Dispute resolution**: designing challenge logic for the case where one player stops cooperating or disagrees on the latest state.
- **Randomness**: handling dice rolls without relying on a trusted third party.
- **Protocol design**: keeping the implementation modular enough that the same state-channel structure could support more than one game.

The thesis also compared this approach with a fully on-chain version on the Ropsten test network. The state channel needed fewer on-chain transactions and cost less.

### Ethereum Data Channel

The two players also need a way to talk to each other directly. I built that part as a companion project, Ethereum Data Channel: a peer-to-peer layer based on WebRTC data channels, with a signaling layer to connect the players and MetaMask signatures to tie each message to a wallet.

## Bachelor’s thesis: Blockchainvis

*University of Perugia, 2016 · JavaScript, D3.js, Node.js, PHP, OrientDB*

Blockchainvis is a tool for exploring Bitcoin transactions visually. The raw transaction history is too large and noisy to inspect directly, so the tool helps you move from an overview of many disconnected groups of transactions down to the few flows you care about.

![Screenshot of the Blockchainvis transaction graph](../../assets/portfolio/bvis.jpg)

It read blockchain data with Bitcore, stored it as a graph in OrientDB, and drew it in the browser with D3.js. You could start from a single transaction, from an address, or from the wider "archipelago" view of separate transaction islands.

The filters were the most useful part. You could narrow the graph by block range, value, balance, miners, and by where flows start or end. The aim was to bring out structures that might matter, such as clusters of transactions or patterns that could point to coin mixing.

The work later became [a paper at ARES 2017](/documents/ares17.pdf), which presented it as a visual analytics tool.
