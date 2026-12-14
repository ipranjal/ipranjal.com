---
title: "Insurance document extraction"
cardTitle: "Insurance document AI"
oneLiner: "Structured data from messy insurance documents."
cardLine: "Structured data from messy insurance documents with Azure Content Understanding."
category: AI
tags:
  - "AI"
  - "Insurance"
role: "Built the document analyzers"
stack:
  - "Azure Content Understanding"
featured: true
order: 3
hasPage: true
overview: "Insurance work runs on documents. I built Azure Content Understanding analyzers that turn insurance documents into structured fields that other systems can use."
problem: "Key data is locked inside PDFs, scans and attachments that people retype by hand."
features:
  - title: "Analyzers per document"
    text: "Each document type gets its own analyzer and field schema."
  - title: "Confidence aware"
    text: "Low-confidence fields are flagged for a person to check."
  - title: "Business rules"
    text: "Extracted values are validated before anything downstream uses them."
  - title: "Structured output"
    text: "Clean JSON that downstream systems can consume."
architecture:
  illustration: arch-insurance-document-extraction.svg
  alt: "Insurance PDFs, forms and attachments are classified and sent to Azure Content Understanding analyzers; business rules validate the fields, low-confidence values go to human review, and structured data flows downstream."
  caption: "Document type and field schema guide extraction; uncertain fields return to human review."
whatIDid:
  - "Built Azure Content Understanding analyzers for insurance document types."
  - "Designed field schemas so extraction produces structured data for downstream systems."
outcomes: []
draft: false
hero:
  image: ../../assets/work/insurance-document-extraction/cover.png
  alt: "Illustrative UI for insurance document extraction, showing a policy and extracted fields on a laptop against a blue background"
---
