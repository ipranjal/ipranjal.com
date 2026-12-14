---
title: "2xCrypto"
oneLiner: "A crypto exchange, built end to end."
cardLine: "A crypto exchange, from trading engine to custom wallets on AWS."
category: Fintech
tags:
  - "Fintech"
  - "Crypto"
role: "Technical head"
stack:
  - "AWS"
featured: true
order: 6
hasPage: true
overview: "2xCrypto is a cryptocurrency exchange. As technical head I built it end to end: the trading platform, the AWS infrastructure under it, and custom wallet infrastructure for deposits and withdrawals."
problem: "An exchange has to match orders correctly and keep money safe, under heavy market load."
features:
  - title: "Trading engine"
    text: "Orders flow into a matching engine and a ledger that keeps every balance and trade consistent."
  - title: "Custom wallets"
    text: "A wallet service moves funds between hot wallets, cold storage and the blockchain."
  - title: "KYC and admin"
    text: "Onboarding checks and operator tools around the trading core."
  - title: "Built for money"
    text: "Monitoring, security and scaling on AWS for a platform that holds people's funds."
architecture:
  illustration: arch-2xcrypto.svg
  alt: "Web and mobile clients reach an API gateway on AWS; orders flow to the matching engine and ledger, and the wallet service settles funds across hot wallets, cold storage and the blockchain."
  caption: "Orders move from client requests through matching and ledger settlement into wallet services."
whatIDid:
  - "Led the technology as technical head and built the exchange platform end to end."
  - "Designed and built the custom wallet infrastructure."
  - "Ran the AWS infrastructure: security, scaling and monitoring."
outcomes: []
draft: false
hero:
  image: ../../assets/work/2xcrypto/hero.png
  alt: "A crypto exchange trading screen with a candlestick chart, order book and wallet panel"
  device: laptop
  framed: true
---
