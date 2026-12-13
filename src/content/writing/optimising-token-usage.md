---
title: "Optimising AI Token Usage: Cost Control in AWS and Azure"
seo_title: "AI Token Cost Control in AWS and Azure"
description: "Put token and model usage controls in the request path: stable prompt caching, model routing, batch versus real time, and measurement per completed task."
card_title: "Where AI token costs sit"
card_description: "Caching, routing and workload shape belong in the architecture."
author: Pranjal Pandey
tags: [AI architecture, model routing, prompt caching]
topics: [Architecture, Agentic AI, AWS, Azure]
cloud: both
problem: "Model spend is shaped by more than the model selected. Repeated context, unnecessary output, retries and synchronous processing all sit in the request path, so cost controls belong in the architecture."
diagram:
  illustration: arch-note-token-cost-architecture.svg
  alt: "A request router sends work through reusable context, different model tiers or a batch queue into usage and quality measurement."
  caption: "Route requests by task, reuse stable context and measure completed work."
published: 2026-10-18
draft: false
cover:
  image: ../../assets/writing/optimising-token-usage.png
  alt: "Blueprint showing an AI request router, cache, model paths, batch queue and usage dashboard."
---

## Architecture: control the request path

When an AI workflow grows, usage is determined by the whole request path: which context is sent, how much the model returns, how often a step retries and whether work needs a synchronous answer. A model change cannot fix waste caused by sending the same irrelevant history on every request.

Measure by task, not only by provider or model. A useful record includes a request identifier, workload, model deployment, input and output usage, retries, latency, review outcome and whether the task completed. Do not put document contents or secrets into a cost dashboard.

## Four design decisions

### 1. Separate stable context from changing input

Put reusable instructions and tool definitions before the user-specific request. Where the selected model and API support prompt caching, stable prefixes may be reused. Amazon Bedrock and Azure OpenAI in Microsoft Foundry Models both document model-dependent prompt-caching features.

Caching is not a universal switch. The model, endpoint, request shape and prefix length affect whether it applies. Test the actual workload, and do not assume cached context remains available for a particular duration unless the service documentation says so.

### 2. Route by task and risk

Use a small, fast model for a narrow classification only after evaluation shows it meets the task's accuracy needs. Keep a stronger model for steps where reasoning quality matters. Route exceptions to a review or escalation path rather than retrying the same request without a new signal.

The trade-off is more routing logic and more evaluation. A cheaper model can increase total work if it causes repeated calls or creates extra human review. Compare completed tasks with the same test set, including corrections and failed runs.

### 3. Split interactive work from batch work

A person waiting for a response has a different latency requirement from a nightly classification job. Keep interactive requests on a request-response path. Put work that can wait behind a queue or batch interface when the provider supports it and the data policy allows it.

Batch processing can reduce pressure on interactive capacity, but it changes retries, status tracking and delivery time. Design idempotent jobs and store a stable job identifier so a retry does not create duplicate downstream work.

### 4. Cap output and make retries deliberate

Ask for the shape of answer the next step needs. Use structured outputs when supported, limit the number of tool calls and put a maximum on retries. Before retrying, distinguish a transient service error from an invalid input or a policy denial.

Aggressive limits can truncate useful reasoning or prevent recovery. Log why a retry happened and review the cases that hit a limit rather than raising the cap by default.

## What goes wrong in practice

The most common blind spot is measuring token usage without measuring task completion. A short answer that needs manual repair is not necessarily efficient. Track the work product and review burden alongside request usage.

The next blind spot is treating prompt caching as permission to keep every instruction forever. Keep sensitive data out of reusable prefixes unless the provider's feature, retention behavior and company policy are understood. Verify the supported model and API before building around a cache hit.

Finally, retries can quietly multiply requests. Add a request budget, an overall deadline and a terminal state that requires a person when automation cannot progress. A system that stops clearly is easier to operate than one that loops until a provider timeout.

## Further reading

- [Prompt caching in Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html)
- [Prompt caching in Azure OpenAI in Microsoft Foundry Models](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/prompt-caching)
- [Amazon Bedrock batch inference](https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html)
- [Azure OpenAI batch deployments](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/batch)

For the execution boundary behind this approach, see the [Taskflo AI case study](/work/taskflo/) and [book a free intro call](/call/).
