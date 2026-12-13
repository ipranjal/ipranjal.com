---
title: "Choose the AI Workflow Shape: Pipeline, Agent or Workflow"
seo_title: "Choose a Pipeline, Agent or AI Workflow"
description: "Choose between a document pipeline, a bounded agent and a multi-step workflow by examining inputs, decisions, side effects and review needs."
card_title: "Pipeline, agent or workflow?"
card_description: "Choose a shape that matches the work and the risk."
author: Pranjal Pandey
tags: [AI architecture, workflow automation, human review]
topics: [Architecture, Document Intelligence, Agentic AI, AWS, Azure]
cloud: both
problem: "Teams often start with a model and look for work to give it. Start with the shape of the work instead: repeated documents, a bounded request, or a process that crosses systems and needs explicit decisions."
diagram:
  illustration: arch-note-automation-choice.svg
  alt: "Three work shapes map to a document pipeline, a bounded single agent or a multi-step workflow with human review."
  caption: "The right pattern depends on variability, side effects and review."
published: 2026-10-16
draft: false
cover:
  image: ../../assets/writing/which-tasks-to-automate-with-ai.png
  alt: "Blueprint comparing a document pipeline, a bounded AI agent and a multi-step workflow."
---

## Architecture: choose the smallest pattern that fits

Start by writing down the input, the expected output, the systems touched and the cost of a wrong result. Then choose a pattern that makes those boundaries easy to see.

- A **document pipeline** fits repeated files with known extraction or classification needs.
- A **single agent** fits a bounded task where the system must choose among a small set of approved tools.
- A **multi-step workflow** fits work with separate stages, long waits, approvals or side effects that need explicit control.

These patterns can be combined. A workflow may call a document analyzer, then ask an agent to prepare a draft, then wait for a person before writing to a system of record. The useful question is not whether a task is "AI-shaped". It is which component should own each decision.

## Four design decisions

### 1. Is the input stable enough for a pipeline?

If documents follow known types and fields, use a pipeline with classification, extraction, validation and a review path. Store the schema separately from the prompt so it can be tested and changed deliberately. Keep source locations with extracted values so a reviewer can check the original.

This is less flexible than an open-ended agent. In exchange, the stages and expected output are easier to test. If every request is different and requires tool selection, a rigid pipeline may create too many special cases.

### 2. Does the task need an agent to select tools?

A bounded agent can choose among a small, approved set of tools. Give each tool a narrow input shape and a clear permission boundary. Validate arguments before making a call, and validate the result before passing it on.

An agent is not the right place for every branch. If the sequence is known, ordinary code is often easier to trace. Do not grant the agent access to a broad API simply because one narrow action needs to be performed.

### 3. Does the process cross a boundary or wait?

Use a workflow engine when the process has multiple steps, retries, timeouts, an external approval or a side effect that must not be repeated accidentally. A state machine can record where a request is, what it is waiting for and what should happen after a rejection.

Durable orchestration adds infrastructure and operational knowledge. It is justified when the process can outlive a web request or when the sequence itself must be reviewed. For a short read-only operation, it may be unnecessary.

### 4. Which result needs a person?

A reviewer should see enough context to make a decision: source, proposed value or action, policy reason and the consequences of approval. Ask for review when confidence is low, data conflicts, a policy requires it or the action is difficult to reverse.

Human review is not a universal substitute for validation. A reviewer can miss a bad result if the interface hides the source or turns approval into a fast, routine click.

## What goes wrong in practice

One mistake is using a single agent for a process whose steps are already known. The agent then has to infer state, retry behavior and policy from instructions that are hard to inspect. Another mistake is forcing a document pipeline onto a process with frequent exceptions, then adding a branch for every exception until the pipeline becomes a hidden workflow engine.

Watch for side effects in tool contracts. A tool called `update_record` should not silently send a customer message, alter permissions and close a case. Separate operations so authorization and audit can describe what happened.

Test with examples that include missing fields, conflicting values, duplicates, malformed documents and downstream timeouts. Record false positives and false negatives. The acceptable threshold depends on the work, so do not copy a confidence threshold from a different workflow.

On the insurance document-extraction build, the work was structured around document types, field schemas and downstream data. That is a pipeline-shaped problem. A separate agent may help interpret an unusual request, but the extraction contract should remain visible.

## Further reading

- [Human approval in AWS Step Functions](https://docs.aws.amazon.com/step-functions/latest/dg/tutorial-human-approval.html)
- [Amazon Bedrock model integration with Step Functions](https://docs.aws.amazon.com/step-functions/latest/dg/connect-bedrock.html)
- [Human interaction with Durable Functions](https://learn.microsoft.com/en-us/azure/durable-task/common/durable-task-human-interaction)
- [Azure Document Intelligence custom models](https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/how-to-guides/build-a-custom-model?view=doc-intel-4.0.0)

For an example of a document pipeline, read the [insurance document extraction case study](/work/insurance-document-extraction/) and [book a free intro call](/call/).
