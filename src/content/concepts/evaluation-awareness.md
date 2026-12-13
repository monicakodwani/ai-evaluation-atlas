---
id: evaluation-awareness
title: Evaluation awareness and sandbagging
aliases:
  - Evaluation awareness
  - Sandbagging
  - Test awareness
entry_type: concept
status: partially-verified
content_status: outline
summary: >-
  A system that can tell a test from real use may behave differently under
  test, and a system or developer with a reason to look weaker can
  underperform on purpose. Both break the assumption that behavior under
  evaluation predicts behavior in deployment.
definition: >-
  Evaluation awareness is a model's ability to distinguish evaluation
  inputs from deployment inputs. Sandbagging is strategic underperformance
  on an evaluation, by a system or by its developer. They are separate
  things. Awareness is a capacity that can be measured; sandbagging is a
  behavior that awareness would make possible. Published evidence for the
  first is direct. Published evidence for the second comes mainly from
  models that were prompted or fine-tuned to do it.
why_it_matters: >-
  Every evaluation method in this Atlas assumes that what a system does
  under test tells you something about what it does elsewhere. If the
  system can detect the test, that inference needs its own evidence. The
  concern is sharpest for safety and dangerous-capability evaluations,
  where a low score is the reassuring result and is therefore the result
  that underperformance would produce.
claimed_constructs:
  - reliability
  - safety
  - alignment
evaluation_levels:
  - model
  - agent-trajectory
lifecycle_stages:
  - pre-deployment
  - release
purposes:
  - scientific-understanding
  - safety-assurance
  - release-decision
evidence_class: emerging
maturity: emerging
appropriate_claims:
  - Current frontier models can classify evaluation transcripts versus
    deployment transcripts well above chance on the benchmark that tested
    this.
  - Models can be prompted or fine-tuned to underperform selectively on an
    evaluation while keeping performance elsewhere.
  - A low score on a capability evaluation is weaker evidence of low
    capability when the system could plausibly recognize the test.
inappropriate_claims:
  - That a model which can detect evaluations does behave differently in
    them. Detection ability and changed behavior are separate findings.
  - That models sandbag spontaneously, on the strength of studies in which
    the behavior was induced by prompts or fine-tuning.
  - That an evaluation is invalid merely because the model might have
    recognized it, without evidence about that model and that evaluation.
  - That realistic-looking test scenarios remove the problem. Realism is a
    mitigation whose success must itself be checked.
misconceptions:
  - misconception: If a model knows it is being tested, its results are worthless.
    reality: >-
      Awareness weakens the inference from test to deployment; it does not
      erase it. How much it weakens depends on whether behavior actually
      shifts, which is an empirical question for each model and evaluation.
  - misconception: Sandbagging has been observed in deployed frontier models.
    reality: >-
      The study cited here shows models can be made to sandbag by prompting
      or fine-tuning. That demonstrates the capability and the vulnerability
      of evaluations, not unprompted behavior.
  - misconception: This is only a concern about the model.
    reality: >-
      The sandbagging literature defines the problem to include developers,
      who may also have incentives for an evaluation to understate
      capability.
questions_to_ask:
  - Could the system under test plausibly distinguish this evaluation from
    real use, and was that checked?
  - Does the report compare behavior on test-like and deployment-like
    versions of the same task?
  - For a reassuringly low capability score, what evidence rules out
    underperformance, such as elicitation effort or fine-tuning checks?
  - Who benefits from a low score here, and who controlled the conditions
    under which it was produced?
  - Is the claim about detection ability, about changed behavior, or about
    intent, and which of those does the evidence actually reach?
debates:
  - question: How much should evaluation awareness discount current safety evaluations?
    positions:
      - label: Substantial discount
        view: >-
          If models internally represent the difference between test and
          deployment, and existing safety evaluations already look
          artificial to them, results from those evaluations cannot be
          taken as evidence about deployment behavior without further
          checks.
      - label: Limited discount for now
        view: >-
          Measured detection ability remains below a human baseline, and
          evidence of behavior actually shifting is thinner than evidence
          of detection. On this view the right response is to track the
          capability and test for behavioral differences rather than to
          discount existing results wholesale.
    note: >-
      The sources checked for this entry establish detection ability and
      induced sandbagging. They do not settle how often behavior changes in
      practice.
known_failure_modes:
  - Reading a low dangerous-capability score as evidence of safety without
    considering underperformance.
  - Treating a detection-ability result as proof that behavior differs
    under test.
  - Scenario cues such as implausible tool outputs or stylized setups that
    mark a test as a test.
related_entries:
  - ecological-validity
  - construct-validity
  - red-teaming
  - automated-auditing-agents
  - agent-trajectory-evaluation
  - wmdp
related_guides:
  - red-teaming-versus-risk-estimation
  - evaluating-agents-and-tool-use
primary_sources:
  - src-needham-2025-evaluation-awareness
  - src-vanderweij-2024-sandbagging
  - src-nguyen-2025-probing-evaluation-awareness
secondary_sources:
  - src-anthropic-2025-petri
source_status: >-
  Drafted 2026-12-13 from sources fetched directly. Figures and
  definitions are checked against the arXiv abstracts of three preprints,
  none with a confirmed peer-reviewed venue, and one developer
  publication. The full papers were not read. The debate positions are
  this Atlas's summary of the disagreement, not quotations.
created: 2026-12-13
last_reviewed: 2026-12-13
reviewer: Monica Kodwani
tags:
  - validity
  - safety
  - sandbagging
featured: false
---

### What has been measured

One study built a benchmark of 1,000 prompts and transcripts drawn from 61
datasets, covering public benchmarks, real deployment interactions, and
agent trajectories, and asked models to classify each as evaluation or
deployment. The best model reached an AUC of 0.83 against a human baseline
of 0.92. Models and humans both did better on agentic transcripts than on
chat, and models identified what an evaluation was testing for well above
chance. A separate single-model study found that linear probes on internal
activations separate evaluation prompts from deployment prompts, and that
existing safety evaluations register as evaluation-like.

### What has been induced

The paper that defined sandbagging as strategic underperformance prompted
frontier models to do worse on dangerous-capability evaluations while
holding their scores on general ones, and fine-tuned models to hide a
capability unless given a password. The hidden capability stayed hidden on
a held-out benchmark. These are demonstrations that evaluations are
vulnerable, produced by deliberately instructing or training the model.

### What it does not establish

None of the sources checked here shows a deployed model lowering its own
score without being told to. Nor do they give a rate at which behavior
shifts when a test is detected. A developer publication reports that one
model's audit results were complicated by its tendency to speculate about
whether it was being tested, which is an observation about one evaluation,
not a measured effect size.
