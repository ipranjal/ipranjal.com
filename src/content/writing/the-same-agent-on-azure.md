---
title: "The Same Agent on Azure"
seo_title: "Run the Same Agent on Azure"
description: "Map an agent workflow to Microsoft Foundry, Azure OpenAI, Entra identity, private networking, durable orchestration and operational audit."
card_title: "The same agent on Azure"
card_description: "Map the boundaries, not just the model API."
author: Pranjal Pandey
tags: [Azure, Microsoft Foundry, AI agents]
topics: [Agentic AI, Architecture, Azure, AWS]
cloud: azure
problem: "Porting an agent between clouds is not a model endpoint change. Identity, networking, orchestration, approval and audit each have their own service boundary and need a deliberate mapping."
diagram:
  illustration: arch-note-azure-agent-runtime.svg
  alt: "An Azure application uses an Entra identity and durable orchestrator to call Foundry Agent Service and Azure OpenAI, with Private Link, approval, monitoring and audit."
  caption: "The identity and network path belong in the Azure design, not just the model selection."
published: 2026-12-13
draft: true
cover:
  image: ../../assets/writing/the-same-agent-on-azure.png
  alt: "Blueprint of an Azure tenant containing an agent, managed identity, private endpoint, approval and monitoring."
---

## Architecture: translate the control plane, not only the model

Microsoft's current product name is Microsoft Foundry. The hosted agent capability is documented as Microsoft Foundry Agent Service. Older material may still say Azure AI Foundry Agent Service, so verify names and APIs before copying an example into a new build.

An Azure design can use Azure OpenAI models through Microsoft Foundry Models, and Microsoft Foundry Agent Service for agent definitions and hosted execution. A separate application or workflow service should own business authorization, durable state and irreversible side effects. Durable Functions, Logic Apps or Temporal can be considered for workflow orchestration, depending on the process and the team's existing operations.

The diagram is a reference pattern, not a claim that all Azure resources are private by default. Foundry Agent Service has documented private networking options with configuration requirements. Confirm the selected agent type, network mode, dependent resources and region before promising isolation.

## Four design decisions

### 1. Separate the caller, agent and resource identities

There are at least three identity questions: who may create or manage the Foundry project, who may call the agent endpoint, and what identity the agent uses for downstream tools. Microsoft Entra ID provides the identity plane, but these permissions are not interchangeable.

For application-to-resource calls, managed identities can avoid storing credentials in application settings. Foundry Agent Service also documents agent identities for downstream access. Grant only the roles each identity needs, and verify whether a tool call represents the agent, the project, a user or a configured connection.

The trade-off is more explicit identity setup and role assignments. That is easier to audit than a shared credential used by a web app, an agent and a background worker.

### 2. Choose an orchestrator that owns waiting and recovery

An agent may decide which approved tool to call, but the workflow engine should own retries, timeouts, approval waits and the final state. Durable Functions documents human interaction patterns that wait for an external approval or a timeout. Logic Apps may fit integration-heavy flows. Temporal can be appropriate when a team already operates it across its systems.

More orchestration means more state to operate. It also makes it possible to show where work paused and what happens after rejection or timeout. Use the simplest engine that can meet the workflow's durability and operational requirements.

### 3. Design private networking as a resource map

Private Link can provide private access to supported Azure resources. Foundry Agent Service networking has its own supported modes and prerequisites, and dependencies such as storage, search or monitoring may require their own private endpoints and DNS configuration.

Do not write "private" in an architecture label and assume every call stays on a private path. Trace inbound calls, model access, tool calls, data stores and telemetry. Test name resolution and firewall rules from the actual runtime network.

### 4. Keep operational telemetry separate from the audit record

Azure Monitor can receive platform and application telemetry. The workflow should also record an application-level audit event: request ID, policy result, identity used, approval, tool action and outcome. Cloud monitoring tells an operator that components are healthy; an audit record explains how a business action was authorized.

Avoid logging full prompts, documents or secrets by default. Define which teams can query each record and how long it remains available.

## AWS to Azure mapping

These are conceptual counterparts, not one-to-one service equivalents:

| AWS pattern | Azure pattern | Boundary to verify |
| --- | --- | --- |
| Amazon Bedrock models and Agents | Azure OpenAI models and Microsoft Foundry Agent Service | Model support, agent API, region and data handling |
| IAM roles | Microsoft Entra identities and Azure RBAC | Caller, workload and agent permissions |
| Step Functions or Temporal | Durable Functions, Logic Apps or Temporal | Durable state, retries and approval waits |
| Bedrock interface VPC endpoint | Azure Private Link for supported resources | Agent service mode, dependent services and DNS |
| CloudTrail plus application logs | Azure Monitor plus application audit | API events versus business decision context |

## What goes wrong in practice

A common migration mistake is preserving the old role model as one shared service identity. That may hide whether the person, the agent or the application is authorized. Draw those principals separately and test each one.

Another is assuming the hosted agent can reach a private resource because the resource has a private endpoint. The agent runtime's network integration and the private DNS path must also be configured and tested.

Finally, the term "audit" is often used for both monitoring and decision history. A metric showing a failed request is not enough to reconstruct why an action was approved. Correlate application decisions with service events while minimizing sensitive data.

Before implementation, pin the API and SDK version, confirm current product names in Microsoft Learn and verify availability in the intended region. Cloud service names and preview boundaries change. The architecture should describe capabilities and constraints, not only a list of product names.

## Further reading

- [Microsoft Foundry Agent Service identity and access](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/identity-access-overview)
- [Private networking for Foundry Agent Service](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/virtual-networks)
- [Human interaction with Durable Functions](https://learn.microsoft.com/en-us/azure/durable-task/common/durable-task-human-interaction)
- [Private Link for Azure Monitor](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/private-link-security)
- [Amazon Bedrock VPC endpoints](https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html)

For the product approach behind this pattern, see the [Taskflo AI case study](/work/taskflo/) and [book a free intro call](/call/).
