---
title: "Running AI Agents Inside Your Own AWS Account"
seo_title: "Run AI Agents Inside Your AWS Account"
description: "A reference architecture for AWS agent workflows using Bedrock, least-privilege IAM, private connectivity, explicit orchestration, human approval and audit."
card_title: "Run agents inside your AWS account"
card_description: "Separate the managed model service from your workload boundary."
author: Pranjal Pandey
tags: [AWS, Amazon Bedrock, AI agents]
topics: [Agentic AI, Architecture, AWS]
cloud: aws
problem: "A company may want its workflow, data access, permissions and operational records governed in its AWS account. That does not mean a managed model service runs inside its VPC, so the architecture must describe both the account boundary and the service boundary."
diagram:
  illustration: arch-note-aws-agent-runtime.svg
  alt: "An application request enters an AWS workload, uses an IAM role and orchestrator to reach Bedrock through a VPC endpoint, and records approvals and audit events."
  caption: "Keep workload control in the account and describe managed service boundaries honestly."
published: 2026-12-13
draft: true
cover:
  image: ../../assets/writing/agents-on-aws.png
  alt: "Blueprint of an AWS account boundary containing identity, a private model path, orchestration, approval and audit."
---

## Architecture: keep the account boundary honest

Start with the systems the workflow may read or change. Run the application and orchestration under a workload identity in the company's AWS account. Connect to Amazon Bedrock through the approved network path. Keep application data and business-system permissions under the customer's control, and treat Bedrock as a managed AWS service rather than compute running inside the customer's VPC.

That distinction matters in a security review. A VPC endpoint can provide private connectivity to a supported Bedrock endpoint. It does not change model processing terms, grant access to data or make a model response an authorized business action.

The diagram is a reference pattern. It is not a claim that the same stack is used by every team. For a known sequence, AWS Step Functions can own state transitions and waits. A team already operating Temporal may prefer to keep orchestration there. Amazon Bedrock Agents can support tool-using agent patterns, and Amazon Bedrock Guardrails can add configured input or output safeguards. None of those replaces application authorization.

## Four design decisions

### 1. Assign an IAM role to each workload

Use an IAM role for the application or task that calls the model. Give it only the actions and resources it needs. Keep separate roles for reading source documents, invoking model APIs, writing approved results and operating the workflow.

An agent's tool list should not be confused with its permissions. A tool can be hidden from the model while the process still has broad credentials. Enforce access in IAM and again at the service that performs the action.

The cost is more roles and policies to test. The benefit is a reviewable answer to "which principal can do this?" Avoid credentials embedded in prompts, source files or durable workflow state.

### 2. Use private connectivity where policy requires it

An interface VPC endpoint powered by AWS PrivateLink can connect a VPC to Amazon Bedrock without routing that connection through a public internet gateway. Check endpoint policies, security groups, DNS and the service endpoint configuration together.

Private networking does not make every dependency private automatically. The application may call storage, queues, identity endpoints and business APIs as well. Map each dependency and confirm its own network path.

### 3. Put orchestration around the agent

A multi-step process needs state, timeout behavior, retries and a place to pause. Use Step Functions or an existing workflow engine to own those concerns. Keep the agent's job narrow: interpret a request, choose among approved tools or draft a result.

Bedrock Agents can orchestrate model and tool interactions, but the surrounding application still decides which actions are allowed. Use a typed tool contract, validate arguments and make write operations idempotent where possible.

Amazon Bedrock Guardrails can be associated with an agent to apply configured safeguards. Treat that as one layer. It does not replace IAM, business rules, validation or a human approval required by company policy.

### 4. Make approval and audit separate capabilities

For a sensitive action, pause the workflow and request a human decision. Step Functions supports callback patterns for workflows that wait for an external response. The approval screen should show the proposed action, source context and consequence, then record who approved or rejected it.

CloudTrail records AWS API activity, including configured Amazon Bedrock events. Configure the event types and selectors you need. CloudTrail is not a complete record of why an application made a decision, so write an application audit event with a request identifier, policy result, approval and downstream result. Keep sensitive content out unless the audit requirement explicitly calls for it.

## What goes wrong in practice

**"Inside our account" means different things to different teams.** The app, workflow state, data and logs may be in the customer's account, while model inference is a managed service call. State that boundary in the diagram and review service-specific data handling separately.

**A guardrail is treated as an authorization layer.** Content safeguards do not decide whether a given employee may update a particular record. Put that decision in an identity-aware policy check close to the action.

**CloudTrail is assumed to contain the whole story.** API events and application decision records answer different questions. Correlate them with a stable request ID, but avoid placing a full prompt or source document in every log.

**Retries repeat a side effect.** A timeout does not prove that a downstream write failed. Use idempotency keys or read-after-timeout checks, and make the workflow stop for an operator when the result is uncertain.

**Private connectivity is mistaken for least privilege.** An endpoint limits the network route; it does not narrow the role's permissions by itself. Review both controls.

The architecture should make every boundary visible: principal, network path, model service, tool, approval and record. That is more useful in a review than a diagram that only names products.

## Further reading

- [Amazon Bedrock Agents](https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html)
- [Associate a Guardrail with an Amazon Bedrock Agent](https://docs.aws.amazon.com/bedrock/latest/userguide/agents-guardrail.html)
- [Amazon Bedrock interface VPC endpoints](https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html)
- [Monitor Amazon Bedrock API calls with CloudTrail](https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html)
- [Human approval in AWS Step Functions](https://docs.aws.amazon.com/step-functions/latest/dg/tutorial-human-approval.html)

For the product principles behind bounded execution, see the [Taskflo AI case study](/work/taskflo/) and [book a free intro call](/call/).
