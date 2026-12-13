---
id: automated-auditing-agents
title: Automated auditing agents
aliases:
  - Automated behavioral auditing
  - Auditor-agent evaluation
  - Petri
entry_type: method
status: partially-verified
content_status: outline
summary: >-
  An AI agent plays the tester. Given a short instruction describing a
  scenario, it builds a simulated situation, converses with the target
  model over many turns, and a second model scores the transcript. The
  method trades depth and realism for breadth and speed.
definition: >-
  Automated auditing uses one model as an auditor to probe another. A
  researcher writes seed instructions in natural language. For each one an
  auditor agent plans, simulates an environment with tools, and interacts
  with the target over multiple turns. A judge model then scores each
  transcript on several behavioral dimensions so that people can find the
  transcripts worth reading. The open-source tool Petri, released by a
  model developer in October 2025, is the example documented here.
why_it_matters: >-
  Manual behavioral testing means building environments, running models,
  and reading transcripts, which limits how many scenarios anyone can
  cover. Automating those steps makes broad exploratory coverage cheap. It
  also stacks three model-dependent components, the auditor, the simulated
  environment, and the judge, so the result inherits the weaknesses of
  each.
claimed_constructs:
  - alignment
  - safety
evaluation_levels:
  - interaction
  - agent-trajectory
lifecycle_stages:
  - pre-deployment
  - release
purposes:
  - risk-discovery
  - scientific-understanding
evaluator_types:
  - model-developer
  - independent-researcher
  - external-evaluator
  - ai-judge
evaluator_filters:
  - ai-judge
  - mixed-human-ai
environments:
  - simulation
  - sandbox
scoring_mechanisms:
  - ai-judge
evidence_class: emerging
maturity: experimental
human_involvement: on-the-loop
access_model: api-only
strengths:
  - Covers many scenarios quickly, which suits early exploration of
    hypotheses about model behavior.
  - Multi-turn and tool-using, so it can reach behaviors that single-prompt
    tests do not.
  - Seed instructions are plain language, which lowers the cost of trying
    a new scenario.
  - Produces full transcripts, so a human can inspect any flagged case
    rather than trusting the score.
limitations:
  - Transcripts often contain cues that the scenario is not a real
    deployment, according to the tool's own technical report.
  - The auditor cannot faithfully simulate complex software or large
    calculations, which bounds the scenarios it can stage.
  - The supplied judge is described by its developer as inconsistent in
    edge cases, and what counts as misaligned behavior is partly a
    subjective judgment.
  - The pilot used 111 seed instructions, which its developer says is too
    few to explore many edge-case behaviors.
  - Documented here from the developer's own publications only.
appropriate_claims:
  - This behavior occurred in these simulated scenarios with this auditor
    and judge, and here are the transcripts.
  - These transcripts are candidates for closer human review.
  - Under the same seeds, auditor, and judge, one model showed a flagged
    behavior more often than another.
inappropriate_claims:
  - That a behavior's frequency in simulated audits estimates its frequency
    in deployment.
  - That a clean audit shows the behavior is absent. Coverage is limited by
    the seed list and by what the auditor can stage.
  - That judge scores are measurements of alignment. The tool's developer
    describes them as coarse and provisional.
  - That cross-model rankings are stable across a different auditor, judge,
    or seed set, unless that was tested.
evidence_produced: >-
  Transcripts of simulated multi-turn interactions, with model-assigned
  scores used to triage them. The evidence is exploratory: it shows that a
  behavior can be elicited under staged conditions.
combine_with:
  - Human review of flagged transcripts, since the judge is a screening
    step.
  - Checks for evaluation awareness, because unrealistic scenarios may be
    recognized as tests.
  - Red teaming by people for scenarios the auditor cannot stage.
misconceptions:
  - misconception: An automated audit is an independent audit.
    reality: >-
      The auditor and judge are themselves models, often from the same
      developer as the target. Automation changes who does the work, not
      who controls the conditions.
  - misconception: More scenarios mean a more reliable result.
    reality: >-
      Breadth helps discovery. It does not fix systematic problems such as
      unrealistic scenarios or a biased judge, which repeat across every
      scenario.
questions_to_ask:
  - Which models served as auditor and judge, and how do they relate to the
    target?
  - Who wrote the seed instructions, and what did they leave out?
  - Were flagged transcripts read by people, and how often did the judge
    and the human reviewers agree?
  - Is there evidence the target treated the scenarios as real?
  - Would the comparison between models survive a different auditor or
    judge?
adoption_evidence: >-
  The developer states that it used automated auditing agents in two of
  its own system cards and in a joint exercise with another developer, and
  that the UK AI Security Institute used a pre-release version of the tool
  in testing one model. These are the developer's statements and were not
  checked against the other parties' publications.
known_failure_modes:
  - Reporting judge scores as headline alignment metrics.
  - Auditors nudging the target toward a behavior in ways no real user
    would.
  - Targets recognizing the scenario as a test.
  - Comparing models audited with different seeds, auditors, or judges.
related_entries:
  - red-teaming
  - ai-as-a-judge
  - ai-judge-bias
  - evaluation-awareness
  - agent-trajectory-evaluation
  - ecological-validity
  - system-cards
  - uk-ai-security-institute
related_guides:
  - red-teaming-versus-risk-estimation
  - ai-as-a-judge
  - evaluating-agents-and-tool-use
primary_sources:
  - src-anthropic-2025-petri
secondary_sources: []
source_status: >-
  Drafted 2026-12-13 from the developer's announcement and technical
  report, both fetched directly. Every factual claim about the tool is the
  developer's own; no independent evaluation of the method was located or
  checked. Other automated auditing tools exist and are not covered.
created: 2026-12-13
last_reviewed: 2026-12-13
reviewer: Monica Kodwani
tags:
  - agents
  - auditing
  - alignment
featured: false
---

### How it differs from neighbouring methods

Red teaming by people searches for failures with human ingenuity and
produces existence proofs. AI-as-a-judge automates only the scoring step.
Automated auditing automates the search, the environment, and the scoring
together. That is why it scales, and why a weakness in any one component
carries through to the result.

### What it does not establish

In its pilot the developer ran the tool across 14 frontier models with 111
seed instructions and called the resulting metrics provisional. An audit of
this kind shows that a behavior can be drawn out in a staged scenario. It
does not give a rate for real use, and a quiet result does not show the
behavior is absent.
