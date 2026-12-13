---
title: "Why AI Pilots Stall at the Architecture Layer"
seo_title: "Why AI Pilots Stall at the Architecture Layer"
description: "AI pilots often reach a demo before data access, permissions, audit and operations are designed. A practical path from prototype to production."
card_title: "Why AI pilots stall"
card_description: "The production gap is usually in data access, permissions and operations."
author: Pranjal Pandey
tags: [AI pilots, production AI, system design]
topics: [Architecture, Agentic AI, AWS, Azure]
cloud: both
problem: "A pilot can produce a convincing answer while using a data path and identity no production team would approve. Until the system has a clear place to run, bounded permissions, a review path and an audit record, a successful demo says little about production readiness."
diagram:
  illustration: arch-note-why-ai-pilots-fail.svg
  alt: "A workflow connects company data through scoped identity and a model runtime, then branches to human review and audit."
  caption: "Data access, identity, oversight and evidence belong in the first architecture."
published: 2026-10-16
draft: false
cover:
  image: ../../assets/writing/why-ai-pilots-fail.png
  alt: "Blueprint showing company data, a permission boundary, an AI workflow, review and a production cloud boundary."
---

## Architecture: decide where the work runs

The first architecture decision is not which model to call. It is where the workflow receives data, where it executes, and which systems it may change. In regulated work, those answers determine whether security can review a real design or only a demo.

I use four questions to make the production boundary visible:

1. **Which data can enter the workflow?** Name the source systems, the fields the task needs and the retention rule. A document pipeline that reads one approved bucket is easier to reason about than an agent with broad access to an entire file share.
2. **Whose identity performs each action?** Separate the person who starts a request, the workload identity that calls a model and the identity that writes to a business system. Give each one only the permissions required for its step.
3. **Which component controls the sequence?** A model can propose a next step, but a workflow runtime should own durable state, retries, timeouts and approvals. This keeps a model response from silently becoming an instruction to perform an irreversible action.
4. **What evidence remains?** Record a request identifier, the policy decision, approval state, tool result and final outcome. Keep sensitive document contents out of logs unless there is a specific, protected reason to retain them.

These are not cloud-specific rules. AWS and Azure each provide identity, private networking, model and observability services. The architecture still needs to say which resources are in scope and how the parts connect.

## Four design decisions

### 1. Put the data boundary before the model

Start with a narrow integration that fetches only the records needed for one task. In AWS, that could mean a workload in a VPC reaching an AWS service through an interface endpoint. In Azure, a private endpoint can keep traffic to a supported resource on a private path. Private connectivity does not replace authorization, data classification or a provider's processing terms.

The trade-off is extra network and identity configuration. That work is useful when it reflects a real company policy. Adding private networking without reviewing endpoint policies, DNS and downstream permissions can create the appearance of control without the control itself.

### 2. Make permissions explicit and short-lived where possible

Use a role or managed identity for the application, then define separate permissions for reading source data, invoking the model and writing a result. A model's answer is data, not proof that the caller is allowed to perform an action.

This adds policy design and testing. It also narrows the damage a prompt, model or integration bug can cause.

### 3. Keep workflow state outside the model

Use a durable orchestrator for retries, long-running work and approvals. Let the model classify, extract or draft within a bounded step. The workflow decides whether the result meets the next step's requirements.

The trade-off is more explicit code and state. That is usually easier to review than a long prompt expected to remember every process rule.

### 4. Design the human path before launch

Choose which fields or actions need a person, what information that person sees, and how the workflow behaves while waiting. A useful review screen includes the source, extracted value, reason for the flag and a clear approve or correct action.

Human review costs time. Removing it before measuring error patterns can cost more in rework and lost trust.

## What goes wrong in practice

The common failure is a demo boundary mistaken for a production boundary. A prototype may use a developer credential, a hand-picked file and a manual restart. Those are reasonable experiments, but they are not the access model, test data or recovery behavior the production team needs to approve.

Another failure is treating a cloud audit service as a complete application trace. Provider logs can show that an API was called. The application still needs to connect that event to a business request, the policy decision and the human approval. Keep those identifiers linked without copying sensitive content into every log.

The third failure is building exception handling after the first exception. Decide what happens when a source is unavailable, an extraction is uncertain, an approval expires or a downstream write is rejected. A safe workflow should stop in a known state, tell an operator what is missing and avoid repeating a side effect blindly.

On an anonymised insurance workflow, the central portal and document processing were separate steps in the build. That distinction matters: a useful interface does not automatically grant the right data access, and an extraction result does not automatically qualify for a downstream action.

## Further reading

- [Amazon Bedrock interface VPC endpoints](https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html)
- [AWS IAM security best practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)
- [Azure managed identities overview](https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/overview)
- [Private Link for Azure Monitor](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/private-link-security)

For a related build, see the [anonymised insurance workflow case study](/work/insurance-ai-workflows/) and [book a free intro call](/call/).
