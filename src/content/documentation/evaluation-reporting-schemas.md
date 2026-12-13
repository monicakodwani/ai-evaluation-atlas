---
id: evaluation-reporting-schemas
title: Evaluation reporting schemas
aliases:
  - Evaluation cards
  - Eval factsheets
  - Run-level reporting
  - Every Eval Ever
entry_type: documentation
status: partially-verified
content_status: outline
summary: >-
  Structured formats for reporting an evaluation itself, covering what was
  run, how, and with what settings, as opposed to documenting a model or a
  dataset. Several were proposed in 2025 and 2026. They standardize what
  is disclosed, not whether it is correct.
definition: >-
  An evaluation reporting schema specifies the fields that should
  accompany an evaluation result. Proposals differ in grain. Some describe
  an evaluation method through a questionnaire. Some define a
  machine-readable record for each run, including prompts and inference
  settings. Some add a layer that summarizes how reproducible, complete,
  and comparable a reported result is. Model cards and system cards report
  results; these formats document the evaluation that produced them.
why_it_matters: >-
  The details that most affect a score, such as prompt template, decoding
  settings, harness, and scorer, are the details most often missing from
  the place the score is quoted. Without them two results on the same
  benchmark cannot be compared. A shared format makes the omissions
  visible and lets results from different harnesses sit in one dataset.
claimed_constructs:
  - transparency
evaluation_levels:
  - model
  - prompt-configuration
  - task
lifecycle_stages:
  - pre-deployment
  - release
purposes:
  - public-accountability
  - scientific-understanding
  - model-comparison
evaluator_types:
  - independent-researcher
  - model-developer
evidence_class: proposed
maturity: emerging
human_involvement: human-led
access_model: fully-open
strengths:
  - Targets the evaluation run, the level at which results become
    comparable or not.
  - Machine-readable formats allow results from different harnesses to be
    pooled and compared.
  - Makes missing information explicit, since an empty field is itself a
    finding.
  - Developed in the open, with public schemas and datasets.
limitations:
  - Several overlapping proposals exist, with similar names and no settled
    standard.
  - A completed record shows what was disclosed. It does not verify that
    the evaluation was run as described.
  - Adoption depends on evaluators or harnesses emitting the format.
    Records reconstructed from papers and leaderboards inherit their gaps.
  - Most of the proposals are preprints without a confirmed peer-reviewed
    venue.
appropriate_claims:
  - This result was reported with, or without, the settings needed to
    reproduce it.
  - These two results were produced under configurations that differ in
    the recorded ways.
  - Across a collection of reported results, these fields are
    systematically missing.
inappropriate_claims:
  - That a fully documented evaluation is a valid one. Documentation
    completeness is separate from construct validity.
  - That a high reproducibility or completeness signal means the score is
    correct.
  - That results stored in a common schema are comparable. A shared
    format does not make differing setups equivalent.
  - That any of these formats is a required or recognized standard.
evidence_produced: >-
  Structured metadata about how an evaluation was conducted, and, in
  aggregate, evidence about what the field typically leaves unreported.
combine_with:
  - Model cards and system cards, which report results but usually not
    run configurations.
  - Evaluation harnesses, which are the natural place to emit run records.
misconceptions:
  - misconception: These are model cards for evaluations, so they do the same job.
    reality: >-
      A model card is written by a developer about a model. These formats
      describe an evaluation or a single run, and some are filled in by
      third parties from public material.
  - misconception: A shared schema makes scores comparable.
    reality: >-
      It records the differences that prevent comparison. One of the
      proposals notes that different frameworks produce divergent scores
      for nominally identical evaluations.
questions_to_ask:
  - Who filled in the record, the evaluator or a third party working from
    public material?
  - Which fields are empty, and are they the ones that drive the score?
  - Does the record let someone rerun the evaluation, or only describe it?
  - Is the completeness signal being read as a quality signal?
adoption_evidence: >-
  Two of the proposals report their own scale. One describes a monitoring
  tool applied across 5,816 models, 635 benchmarks, and 101,843 results.
  The other describes a community repository spanning 22,235 models, 2,273
  benchmarks, and 31 formats. These are the authors' figures for their own
  collections, and they measure coverage of existing results, not uptake
  of the format by evaluators.
known_failure_modes:
  - Treating documentation completeness as evidence of sound methodology.
  - Confusing similarly named proposals with one another.
  - Pooling results across harnesses without checking recorded settings.
related_entries:
  - model-cards
  - system-cards
  - evaluation-reproducibility
  - benchmark-based-evaluation
  - lm-evaluation-harness
  - helm-infrastructure
  - inspect-ai
  - construct-validity
related_guides:
  - reading-an-ai-evaluation-report
  - benchmarks-and-their-limits
primary_sources:
  - src-bordes-2025-eval-factsheets
  - src-dhar-2025-evalcards
  - src-ghosh-2026-evaluation-cards
  - src-batzner-2026-every-eval-ever
secondary_sources: []
source_status: >-
  Drafted 2026-12-13. Each proposal's description and figures are checked
  against its arXiv abstract, and one against its project page. The full
  papers and the schemas themselves were not read. None of the four arXiv
  records names a peer-reviewed venue.
created: 2026-12-13
last_reviewed: 2026-12-13
reviewer: Monica Kodwani
tags:
  - documentation
  - reproducibility
  - reporting
featured: false
---

### Four proposals, three grains

- **Method-level questionnaire.** Eval Factsheets (December 2025) documents
  an evaluation along five dimensions: context, scope, structure, method,
  and alignment, the last covering reliability, validity, and robustness.
- **Summary format.** EvalCards (November 2025) names reproducibility,
  accessibility, and accountability as the gaps in current reporting and
  proposes a concise summary format.
- **Run-level record.** Every Eval Ever (June 2026) defines a single JSON
  document per evaluation, with an optional per-instance companion schema
  and converters from existing harnesses and leaderboards.
- **Interpretive layer.** Evaluation Cards (June 2026) combines benchmark
  metadata, run data, and model metadata, and derives four signals:
  reproducibility, documentation completeness, provenance and risk, and
  score comparability.

### What it does not establish

A filled-in record is a disclosure. It tells a reader what the evaluator
says was done. Whether the benchmark measures what it claims to, and
whether the run happened as recorded, are questions these formats make
easier to ask and do not answer.
