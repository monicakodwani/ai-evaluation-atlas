---
id: time-horizon-measurement
title: Time-horizon measurement
aliases:
  - Task-completion time horizon
  - 50% time horizon
entry_type: method
status: partially-verified
content_status: outline
summary: >-
  Expresses an AI system's capability as the length of task, measured in
  the time skilled humans take, that the system completes half the time.
  The unit is intuitive, the uncertainty is wide, and the measured tasks
  are mostly software.
definition: >-
  The 50%-task-completion time horizon is the human completion time of
  tasks that a model succeeds at with 50% probability. To estimate it,
  people with relevant expertise are timed on a set of tasks, models
  attempt the same tasks, and a curve is fitted relating success to human
  task length. The result is a single duration per model, which can be
  tracked across model releases.
why_it_matters: >-
  Most benchmark scores have no meaning outside the benchmark. A duration
  in human working time is a unit people can reason about, and it does not
  saturate the way a percentage does. That is also the risk. A number that
  reads as "hours of work" invites conclusions about automating jobs that
  the measurement was not designed to support.
claimed_constructs:
  - capability
  - reliability
evaluation_levels:
  - task
  - agent-trajectory
lifecycle_stages:
  - pre-deployment
  - release
purposes:
  - scientific-understanding
  - model-comparison
  - risk-discovery
evaluator_types:
  - independent-researcher
  - external-evaluator
evaluator_filters:
  - automated-verifier
  - expert
environments:
  - sandbox
  - private-benchmark
scoring_mechanisms:
  - execution-based
evidence_class: emerging
maturity: emerging
human_involvement: human-led
organization: METR
strengths:
  - Reports capability in a unit grounded in human performance.
  - Places models from different generations on one scale, so a trend can
    be fitted.
  - The originating organization publishes its own revisions, including
    ones that move earlier estimates.
limitations:
  - Confidence intervals are wide. After the January 2026 revision the
    upper bound for one recent model was still 2.3 times its point
    estimate.
  - Estimates depend on the task suite and infrastructure. The same
    revision lowered estimates for two older model versions by 35% and 57%
    and raised two recent ones by 55% and 11%.
  - Tasks are drawn mainly from software and research engineering.
  - A 50% success threshold describes tasks a system fails half the time,
    which is far from dependable performance.
  - Human time depends on who the humans are and what context they have.
appropriate_claims:
  - On this task suite, this model succeeds about half the time on tasks
    that take skilled humans roughly this long, within a stated interval.
  - Across the models measured, the estimated horizon has grown over time
    at approximately the fitted rate.
inappropriate_claims:
  - That a model with an N-hour horizon can do N hours of a person's job.
  - That the horizon transfers to domains outside the measured tasks.
  - That the fitted trend will continue. Extrapolation is a forecast, not
    a measurement.
  - That small differences between models are meaningful when their
    intervals overlap.
  - That a model reliably completes tasks at its 50% horizon.
evidence_produced: >-
  A point estimate and interval, per model, for the human task length at
  which measured success is 50%, plus a fitted trend across models.
combine_with:
  - Repeated-trial reliability measures, since 50% success says little
    about consistency.
  - Domain-specific evaluations before drawing conclusions outside
    software tasks.
  - Field or deployment evidence before drawing conclusions about real
    work.
misconceptions:
  - misconception: A two-hour horizon means the model works unattended for two hours.
    reality: >-
      The duration is how long humans take on tasks the model finishes half
      the time. It is not the model's running time and not a reliability
      guarantee.
  - misconception: The doubling time is a measured law.
    reality: >-
      It is a fit to a limited set of models and tasks. The originating
      paper conditions its own forecast on the results generalizing to
      real-world tasks.
questions_to_ask:
  - Which task-suite version and infrastructure produced this estimate?
  - How wide is the interval, and does the comparison being made survive
    it?
  - Who were the human baseliners, and how were their times measured?
  - Is the claim about the measured tasks or about work in general?
  - Is a trend being reported or extrapolated?
debates:
  - question: Does time horizon on software tasks indicate general capability for autonomous work?
    positions:
      - label: Useful general indicator
        view: >-
          A human-time scale tracks something benchmarks miss, the ability
          to sustain long tasks and recover from mistakes, and the trend
          across model generations is informative about where autonomy is
          heading.
      - label: Narrow measurement
        view: >-
          The tasks are self-contained software problems with automatic
          scoring. Real work involves ambiguity, context, and coordination
          that the suite does not contain, so the number should be read as
          performance on that suite.
    note: >-
      The originating paper lists external validity among its own
      limitations. The positions are this Atlas's summary of the
      disagreement; no critique paper was checked for this entry.
reliability_evidence: >-
  The January 2026 revision re-estimated 14 of the 33 previously measured
  models on a larger suite (228 tasks, up from 170, with tasks of eight
  hours or more rising from 14 to 31). New estimates generally fell inside
  the earlier confidence intervals, though the authors note the two suites
  share many tasks, so this is not a test on independent tasks.
validity_evidence: >-
  The originating paper identifies external validity as a limitation. No
  study relating time-horizon estimates to performance on real workplace
  tasks was checked for this entry.
known_failure_modes:
  - Quoting the point estimate without its interval.
  - Reading the duration as job-automation capacity.
  - Comparing estimates produced by different suite versions.
  - Extrapolating the trend as if it were data.
related_entries:
  - agent-trajectory-evaluation
  - ecological-validity
  - construct-validity
  - reliability
  - benchmark-saturation
  - inspect-ai
  - benchmark-based-evaluation
related_guides:
  - evaluating-agents-and-tool-use
  - benchmarks-and-their-limits
primary_sources:
  - src-kwa-2025-time-horizon
  - src-metr-2026-time-horizon-1-1
secondary_sources: []
source_status: >-
  Drafted 2026-12-13. The definition, the first headline figures, and the
  stated limitation are checked against the arXiv abstract of the
  originating paper; revision details are checked against the
  organization's January 2026 update, fetched directly. The full paper was
  not read. The organization's results page was marked as no longer
  actively updated when checked, so current model estimates are not given.
created: 2026-12-13
last_reviewed: 2026-12-13
reviewer: Monica Kodwani
tags:
  - agents
  - capability
  - forecasting
featured: false
---

### What the originating paper reported

The paper timed humans with relevant expertise on tasks from two existing
suites plus 66 new shorter ones. The frontier model of early 2025 had a
horizon of around 50 minutes, and the frontier horizon had been doubling
about every seven months since 2019, possibly faster in 2024.

### What changed in the revision

In January 2026 the organization enlarged the task suite, removed or
repaired tasks that were confusing, easy to reward-hack, or wrongly
scored, and moved to a different evaluation framework. Individual model
estimates moved by tens of percent in both directions. That is useful
information about the method: the number depends on the suite.

### What it does not establish

A time horizon is not a statement about any occupation, and it is not a
reliability level. The forecast attached to it in the originating paper is
explicitly conditional on the results generalizing to real-world software
tasks.
