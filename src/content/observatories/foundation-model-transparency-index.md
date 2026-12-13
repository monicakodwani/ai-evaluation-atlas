---
id: foundation-model-transparency-index
title: Foundation Model Transparency Index
aliases:
  - FMTI
entry_type: observatory
status: partially-verified
content_status: outline
summary: >-
  A scored assessment by Stanford CRFM of how much foundation-model
  developers publicly disclose across the model lifecycle.
definition: >-
  The index scores major foundation-model developers against a rubric of
  disclosure indicators — covering data, compute, model properties, and
  downstream use — based on public documentation and, since the
  2024 edition, reports submitted by developers. Unlike most observatories
  it applies an explicit scoring framework, but what it scores is
  disclosure: what developers say, not whether what they say is true or
  whether the underlying practice is adequate.
claimed_constructs:
  - transparency
evaluation_levels:
  - organization
lifecycle_stages:
  - monitoring
  - release
purposes:
  - public-accountability
evaluator_types:
  - independent-researcher
evaluator_filters:
  - expert
environments:
  - retrospective-audit
scoring_mechanisms:
  - policy-rule-checking
evidence_class: emerging
maturity: emerging
human_involvement: human-led
organization: Stanford Center for Research on Foundation Models
access_model: fully-open
strengths:
  - An explicit, published rubric makes the assessment itself inspectable
    and repeatable across editions.
  - Creates comparative pressure on developers by making disclosure gaps
    visible and citable.
  - Annual editions support trend claims about disclosure. The average
    score rose from 37 to 58 out of 100 between the 2023 and 2024
    editions, then fell to 40 in 2025, with developers most opaque about
    training data, training compute, and post-deployment usage and impact.
limitations:
  - Measures disclosure, not truth or substantive safety — a developer can
    score well by documenting practices the index cannot verify.
  - The evidence base changed between editions. The 2023 edition scored
    publicly available information; from 2024 developers submitted
    reports, which the authors say drove much of that year's increase.
    The 2025 edition also added indicators, so year-on-year averages are
    not like-for-like.
  - Rubric choices embed judgments about what transparency means that are
    themselves contestable.
appropriate_claims:
  - Developer A publicly discloses more of the indexed items than developer
    B in a given edition.
  - Disclosure across the industry rose or fell between editions on the
    indexed dimensions.
inappropriate_claims:
  - That a high transparency score establishes the disclosed practices are
    adequate, safe, or truthfully described.
  - That transparency scores rank the safety of developers' models.
why_it_matters: >-
  Transparency scores get cited as proxies for responsible practice; keeping "what developers disclose" separate from "what they do" is the entire point of reading the index well.
evidence_produced: >-
  Rubric-based scores of developers' public disclosure across lifecycle
  dimensions — a measurement of what is disclosed, not of whether
  disclosed practices are adequate or truthful.
combine_with:
  - Independent verification of specific disclosed practices before
    treating them as facts.
  - Critical reading of the underlying system cards and documentation the
    scores summarize.
  - Regulatory and incident records, which capture behavior disclosure
    does not.
misconceptions:
  - misconception: A high transparency score means responsible practice.
    reality: >-
      The index scores disclosure. A developer can document questionable
      practices thoroughly and score well; another can behave well and
      disclose little.
  - misconception: Falling index scores mean the industry is behaving worse.
    reality: >-
      Falling scores mean less is being disclosed — a retreat in
      transparency, which may or may not track a change in practice.
questions_to_ask:
  - Which indicators drive the score being cited, and which are near zero?
  - How much of the input is self-reported by developers?
  - What value judgments does the rubric embed about what transparency
    means?
  - What would verification — rather than disclosure scoring — require?
related_entries:
  - system-cards
  - model-cards
  - oecd-ai
related_guides:
  - from-model-scores-to-system-assurance
primary_sources:
  - src-bommasani-2023-fmti
  - src-bommasani-2024-fmti
  - src-wan-2025-fmti
source_status: >-
  Reviewed 2026-12-13. The indicator count, the developers scored, the
  change in method between the 2023 and 2024 editions, and the average
  scores for all three editions are checked against the arXiv abstracts.
  The full papers and per-developer reports were not read. Whether the 2025
  edition kept the developer-report method was not checked.
created: 2026-07-31
last_reviewed: 2026-12-13
reviewer: Monica Kodwani
tags:
  - transparency
  - disclosure
featured: false
---
