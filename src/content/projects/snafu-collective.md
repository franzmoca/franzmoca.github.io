---
title: "Snafu Collective"
date: 2021-03-01
description: "Low-fee NFT marketplace for an Italian artist collective on xDai / Gnosis, with ERC1155 editions and SNAFU token mechanics."
tags: ["Solidity", "Vue.js", "ERC1155", "xDai / Gnosis", "Ethers.js", "IPFS"]
featured: true
links:
  - label: "GitHub org"
    url: "https://github.com/SNAFU-Collective"
  - label: "Smart contracts"
    url: "https://github.com/SNAFU-Collective/snafu-smartcontracts"
  - label: "Bored David ERC721"
    url: "https://github.com/SNAFU-Collective/bored-david-erc721"
---

I worked with an Italian collective of artists experimenting with NFTs, and helped build part of their marketplace and smart contracts.

## Context

The idea was a marketplace on xDai Chain, now Gnosis Chain, where artists could mint and trade without paying Ethereum mainnet fees.

## What I worked on

I contributed to the marketplace logic, the Solidity contracts, and the frontend integration. The frontend was built in Vue with Ethers.js and Web3Modal for wallet connections, and the collective published the smart contracts as open source.

The marketplace used ERC1155 to support both unique works and editions. NFTs could also be converted into the `$SNAFU` ERC20 token according to their rarity.

## Beyond the marketplace

The collective also published contracts for swaps, vesting, and Snapshot governance around the token. A related project, **Bored David**, was a separate ERC721 collection deployed on multiple chains.
