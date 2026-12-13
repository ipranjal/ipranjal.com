---
title: "Taskflo AI"
oneLiner: "The trust layer for enterprise AI agents."
cardLine: "Run AI agents in your own cloud. Every action checked and logged."
category: AI
tags:
  - "AI infrastructure"
  - "Enterprise agents"
role: "Founder"
years: "2026\u2013present"
url: https://taskflo.ai
stack:
  - "Temporal"
  - "AWS"
  - "Azure"
  - "Amazon Bedrock"
  - "Azure OpenAI"
featured: true
order: 1
hasPage: true
overview: "Taskflo lets companies run AI agent workflows inside their own cloud. A workflow is designed in Studio, given hard limits, signed and only then deployed, so security and compliance teams can say yes to agents doing real work."
problem: "Regulated companies can't let an AI agent touch production without knowing exactly what it may do."
features:
  - title: "Studio"
    text: "Design agent workflows visually and review their limits before go-live."
  - title: "Sealed bundle"
    text: "A signed, one-way package moves from Studio into your cloud. The runtime stays in your account."
  - title: "Four checks"
    text: "Every action is authorised, checked against policy, executed and attested. A denied action stops and is recorded."
  - title: "Human approval"
    text: "Irreversible or high-value actions wait for a person before they run."
architecture:
  illustration: arch-taskflo.svg
  alt: "Workflows are designed and bounded in Studio, shipped as a signed bundle and run in the customer's cloud, where every action passes four checks, gated actions wait for a human and each step is recorded."
  caption: "Design approval ends at the signed bundle; execution remains within the customer's AWS or Azure account."
whatIDid:
  - "Founded Taskflo and designed the split between design time and runtime, so data never leaves the customer's cloud."
  - "Built the four checks on every action: authorise, comply, execute, attest."
  - "Defined declared bounds per workflow version: cost, reachable systems, irreversible actions and approvals."
  - "Built the runtime on Temporal so long-running workflows survive failures and retries."
outcomes:
  - value: "In development"
    label: "Talking with banking, insurance and healthcare teams"
status: "In development"
draft: false
hero:
  image: ../../assets/work/taskflo/hero.png
  alt: "Taskflo website on a laptop: \"The trust layer for enterprise AI agents\" with the four-check flow"
  device: laptop
  framed: true
---
