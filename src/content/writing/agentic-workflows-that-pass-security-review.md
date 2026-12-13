---
title: "Agentic Workflows That Pass Security Review"
seo_title: "Agentic Workflows That Pass Security Review"
description: "Four controls for production agent workflows: authorize, comply, execute and attest, with declared bounds, human approval and an audit trail."
card_title: "Agentic workflows and security review"
card_description: "Authorize, comply, execute and attest every action."
author: Pranjal Pandey
tags: [agentic AI, security review, workflow controls]
topics: [Agentic AI, Architecture, AWS, Azure]
cloud: both
problem: "A demo agent can call a tool before a production team knows which identity authorized it, which policy applies or what evidence remains. Security review needs a bounded workflow with explicit checks around each action."
diagram:
  illustration: arch-note-secure-agent-workflow.svg
  alt: "Declared workflow bounds lead through authorization, compliance, execution and attestation, with a human approval branch and audit record."
  caption: "Every action crosses four checks; selected actions stop for a person."
published: 2026-12-13
draft: true
cover:
  image: ../../assets/writing/agentic-workflows-security-review.png
  alt: "Blueprint of a bounded agent action passing authorization, policy, execution and attestation gates."
---

## Architecture: make each action reviewable

Security review becomes concrete when a workflow has a declared boundary. State which systems it can reach, which actions it may take, what limits apply and which actions require approval. Then check each proposed action before execution and record the result afterward.

The four checks are:

1. **Authorise:** confirm the caller, workload identity, target resource and requested action are allowed.
2. **Comply:** evaluate company policy, declared workflow bounds and required approvals.
3. **Execute:** call a narrow tool with validated arguments and a least-privilege identity.
4. **Attest:** record which checks ran, whether a person approved, what happened and how the workflow ended.

The checks are not a claim that a model can prove its own safety. They are workflow controls around the model's proposal. A deterministic policy engine can reject an action; the agent should not be able to override that decision by changing its wording.

This is the thinking behind Taskflo AI: workflows are designed with declared bounds, then run as a signed bundle inside the customer's cloud, where actions are checked and recorded. Taskflo AI is in development and has no customers yet. The architecture is a product direction, not a customer result.

## Four design decisions

### 1. Declare bounds before a workflow runs

For each workflow version, define reachable systems, permitted actions, data scope, limits and approval rules. Make the version visible in the execution record so an operator can tell which policy applied.

The trade-off is that teams must review changes to those bounds. That is deliberate. A new tool or broader data scope is a security change, not a harmless prompt edit.

### 2. Authorize the exact action

Evaluate the principal, target and operation together. An employee allowed to read a policy document is not automatically allowed to update a claim. A model's confidence does not grant permission.

Keep authorization close to the system that performs the action. Validate the tool arguments and use an identity with only the required scope. If the downstream service supports its own access check, preserve that as an independent control.

### 3. Apply policy before execution

Check constraints that can be expressed as rules before calling a write tool. Examples include an approved destination, a required field, a permitted action type or a mandatory approval state. Use model-based classification only as an input to a policy decision, not as the policy itself.

Not every policy can be reduced to a simple condition. In those cases, route a clear summary and the supporting source to a person. Keep the workflow paused while approval is pending, and define what happens when the request expires or is rejected.

### 4. Attest with evidence, not a success message

Record a request ID, workflow version, principal, policy outcome, approval event, tool name, result status and timestamp. Store sensitive data separately with appropriate access controls. A log line saying "agent completed" is not enough to explain why an action was allowed.

The trade-off is storage and operational responsibility. Keep only the evidence needed for investigation and compliance, and define retention and access rules. Make the record tamper-resistant where the business requirement calls for it.

## What goes wrong in practice

**The prompt becomes the only policy.** Prompts guide a model, but they are not an authorization boundary. Put access checks in code and the target service.

**Approval is a decorative button.** If the reviewer cannot see what will change, which data supports it and what happens after approval, the human step is weak. Show the proposed action and preserve the decision.

**Retries duplicate a side effect.** If a tool times out after a write, the workflow may not know whether the action completed. Use idempotency, query the outcome where possible and pause for a person when state is ambiguous.

**Audit captures too much or too little.** Full prompts can expose sensitive data. Minimal logs can make an incident impossible to investigate. Define the record at the action boundary and link to protected source data only when needed.

**A model response is treated as proof.** A model can explain why it wants to act, but the explanation is not evidence that the underlying fact is true or the operation is authorized. Validate against trusted data and policy.

The design goal is not to remove judgment from every workflow. It is to make the boundary between automated and human decisions visible, testable and reviewable.

## What to bring to the review

Bring the workflow diagram, the identity and permission map, the allowed tool contracts, the approval rules and a small set of test cases. Include at least one denial, timeout, malformed result and retry scenario. Show which event records are produced and where sensitive source data is kept. This gives reviewers something they can challenge directly, instead of asking them to infer controls from a prompt or a product demo.

## Further reading

- [Amazon Bedrock Guardrails](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html)
- [Amazon Bedrock Agents and Guardrails](https://docs.aws.amazon.com/bedrock/latest/userguide/agents-guardrail.html)
- [Amazon Bedrock CloudTrail logging](https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html)
- [Microsoft Foundry Agent Service identity and access](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/identity-access-overview)
- [Private networking for Foundry Agent Service](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/virtual-networks)

For the current product boundary, read the [Taskflo AI case study](/work/taskflo/) and [book a free intro call](/call/).
