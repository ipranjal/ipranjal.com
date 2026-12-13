---
title: "Document Intelligence on Azure: From Messy PDFs to Structured Data"
seo_title: "Document Intelligence on Azure"
description: "A practical Azure document pipeline: classify files, analyze with a schema, validate confidence, route uncertain fields to review and emit structured data."
card_title: "Document intelligence on Azure"
card_description: "From mixed insurance files to reviewed, structured fields."
author: Pranjal Pandey
tags: [document extraction, insurance, Azure]
topics: [Document Intelligence, Architecture, Azure]
cloud: azure
problem: "Insurance data arrives as PDFs, scans, forms and email attachments, often with different layouts. People can retype the same fields, but a production workflow needs to preserve where each value came from and route uncertain results to review."
diagram:
  illustration: arch-note-azure-document-intelligence.svg
  alt: "PDFs, scans and email enter classification and Azure document analysis, then move through schema checks, confidence review and structured output."
  caption: "Classify first, keep field provenance, and send uncertain values to a person."
published: 2026-12-13
draft: true
cover:
  image: ../../assets/writing/document-intelligence-on-azure.png
  alt: "Blueprint of insurance documents flowing through classification, extraction, human review and structured data."
---

## Architecture: classify before extracting

The pipeline should make its assumptions visible before it calls an analyzer. Accept a bounded set of file types, record where each document came from, classify it, then select an analyzer and field schema that match the document. The result should carry the source location for each extracted value, validation status and a clear route to human review.

The diagram shows a reference flow, not a claim that every Azure service runs in one process. Azure AI Document Intelligence and Azure Content Understanding in Microsoft Foundry Tools are separate options. Pick one after checking supported file types, model behavior, region availability, API version and the shape of the data you need.

In the anonymised insurance document-extraction work, I built Azure Content Understanding analyzers for document types and designed field schemas that produce structured data. The useful lesson was not "send every PDF to a model." It was to keep classification, field meaning, validation and review as explicit parts of the system.

## Four design decisions

### 1. Treat classification as a real stage

Before extraction, decide which document families the workflow supports. A packet may contain a form, a statement and a letter in one upload. A classifier can route each item to an appropriate analyzer, while a low-confidence classification can stop for review rather than silently selecting the wrong schema.

Keep the original file and a stable document identifier connected to every derived result. This supports deduplication, corrections and later audits. It also lets a reviewer open the source without copying document contents into unrelated logs.

The trade-off is another model or rule stage, plus a labelled evaluation set. If all inputs are already separated and reliably named, classification may add little. If the intake is mixed, skipping it can make every later confidence score misleading.

### 2. Make field schemas specific and typed

Define fields in business language. A field such as `effectiveDate` should have a type, an expected format, a description and a rule for missing or conflicting values. Avoid a single broad field called `details`; it is difficult to validate and difficult for a downstream system to use.

Azure Content Understanding analyzers can combine extraction configuration with a field schema and return structured output. Azure AI Document Intelligence provides prebuilt and custom document models. Their capabilities and supported inputs differ, so choose based on actual samples instead of assuming they are interchangeable.

A schema is a contract, not proof that the value is correct. Keep raw text and source location where the service provides them, then validate the value against business rules. For example, check a date format or whether a required field is present before sending it onward.

### 3. Use confidence as a routing signal, not a verdict

Confidence can help decide which results need attention. It does not mean the extracted value is true. Set review rules against a labelled set that reflects real documents, including scans, unusual layouts, missing pages and conflicting fields.

A field can be readable but still be the wrong field. A high score can also hide a mismatch between the document type and the business context. Combine model confidence with schema validation, cross-field checks and the consequences of an error.

For low-confidence or conflicting values, show the reviewer the source page, highlighted evidence, proposed value and reason for review. Save the correction with a reference to the original result. That creates a usable feedback loop without asking a reviewer to repeat the whole task.

### 4. Separate extraction from business actions

Return a structured result to a validation stage. Do not let an analyzer write directly to a system of record. A downstream workflow can decide whether a result is complete, whether a human must approve it and which service identity is allowed to perform the write.

This separation adds a hand-off and some storage. It prevents a change to an extraction schema from quietly changing who can update a business record.

## What goes wrong in practice

**One analyzer for every file.** The system may appear to work on a few examples and fail as soon as the layout changes. Split by meaningful document family and keep an explicit path for unknown types.

**Confidence used as a single magic threshold.** The appropriate threshold depends on the field and the cost of a wrong value. Evaluate false accepts and false rejects per field. For high-impact fields, a human check may remain appropriate even when model confidence is high.

**No source reference.** A reviewer sees a value but cannot find it in the document. Preserve page, span or bounding-box information when the service returns it, and display it next to the proposed value.

**Output sent downstream too early.** A syntactically valid JSON object can still contain an invalid date, conflicting party name or unsupported category. Validate types and business rules before the hand-off.

**Logs become a second document store.** Keep operational telemetry and audit identifiers, but define where original files, extracted text and corrections are stored. Apply access controls and retention rules to each.

## Further reading

- [Azure Content Understanding analyzer reference](https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/concepts/analyzer-reference)
- [Improve confidence and grounding in Content Understanding](https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/document/analyzer-improvement)
- [Document Intelligence confidence scores](https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/concept/accuracy-confidence?view=doc-intel-4.0.0)

For the anonymised project context, read the [insurance document extraction case study](/work/insurance-document-extraction/) and [book a free intro call](/call/).
