An AWS workload can run in your account while Bedrock remains a managed service.

Draw both boundaries, not just the model box:
Use workload roles with only required permissions.
Connect through private endpoints where policy requires them.
Keep retries, approvals and durable state in an orchestrator.
Treat guardrails as one layer, not authorization.
Correlate CloudTrail events with application audit records.

![AWS workload, identity, Bedrock, approval and audit boundaries](../../../src/illustrations/arch-note-aws-agent-runtime.svg)

Read: https://ipranjal.com/notes/running-ai-agents-inside-your-own-aws-account/?utm_source=linkedin
