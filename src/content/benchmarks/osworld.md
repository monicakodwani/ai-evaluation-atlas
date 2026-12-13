---
id: osworld
title: OSWorld
entry_type: benchmark
status: partially-verified
content_status: outline
summary: >-
  An agent benchmark that evaluates computer-use agents on tasks in real
  operating-system applications rather than simplified simulated
  environments.
definition: >-
  OSWorld places an agent in a real computer environment — actual
  applications, files, and interfaces — and scores whether it completes
  defined tasks. The introducing paper describes 369 tasks, each with an
  initial-state setup and a custom execution-based evaluation script, in an
  environment that supports Ubuntu, Windows, and macOS. Compared with single-turn question answering, it raises
  ecological realism for computer-use agents, while remaining a bounded,
  fixed-task environment.
claimed_constructs:
  - capability
evaluation_levels:
  - agent-trajectory
  - task
  - tool-call
lifecycle_stages:
  - pre-deployment
purposes:
  - model-comparison
  - scientific-understanding
evaluator_types:
  - model-developer
  - independent-researcher
evaluator_filters:
  - automated-verifier
environments:
  - public-benchmark
  - sandbox
scoring_mechanisms:
  - execution-based
evidence_class: emerging
maturity: emerging
human_involvement: none
access_model: fully-open
strengths:
  - Real applications and operating-system state make results more
    deployment-relevant than toy environments.
  - Task success is checked against the environment's actual end state
    rather than judged text.
limitations:
  - The grading pipeline has been exploited. A 2026 preprint auditing ten
    agent benchmarks reports a complete exploit against OSWorld's grader,
    and reports that its patching pipeline then closed the flaws it found
    within three iterations. Which version produced a score now matters.
  - Fixed task sets remain vulnerable to memorization and
    environment-specific strategies as the benchmark ages.
  - Outcome-oriented scoring does not itself assess whether the agent's
    trajectory was safe, authorized, or efficient.
  - Agent results are highly sensitive to scaffolding, retries, and
    environment state, which published numbers often under-report.
appropriate_claims:
  - Agent system A completes more of these computer-use tasks than agent
    system B, under the stated scaffold, budget, and number of runs.
  - A given model-plus-scaffold configuration succeeds at a stated rate on
    this task distribution, with variance across runs reported.
inappropriate_claims:
  - That an OSWorld score establishes an agent is safe to operate on a real
    user's computer — safety properties such as permission respect and
    injection resistance are not what the tasks score.
  - That results transfer to workflows, applications, or task types outside
    the benchmark's environment coverage.
  - That a single-run success rate characterizes a stochastic agent's
    dependable performance.
why_it_matters: >-
  Computer-use agents are moving into real workflows, and the gap between environment success rates and safe deployed behavior is exactly where overclaiming happens.
evidence_produced: >-
  End-state task success rates for computer-use agents in real
  applications, under a specified scaffold, budget, and number of runs —
  capability evidence within the environment's task distribution.
combine_with:
  - Trajectory and process review, since end states can be reached through
    unsafe or unauthorized steps the checker does not score.
  - Prompt-injection and permission-boundary testing before any claim
    about safe operation on a user's machine.
  - Repeated runs with variance reported, given agent stochasticity.
misconceptions:
  - misconception: OSWorld success means the agent can safely use a computer.
    reality: >-
      It means the agent reached scored end states on bounded tasks.
      Safety properties — respecting permissions, resisting injected
      instructions, avoiding destructive shortcuts — are not what the task
      checkers measure.
  - misconception: A single success rate characterizes the agent.
    reality: >-
      The number belongs to a model-plus-scaffold-plus-budget
      configuration, and run-to-run variance is large; a different
      scaffold or a second run can move it substantially.
questions_to_ask:
  - How many runs produced this number, and what was the variance?
  - What scaffold, tools, and budget — and are they reported as part of
    the result?
  - Which task families drive the success rate?
  - Were any safety or authorization behaviors observed during the runs,
    and did anyone look?
  - How would performance change on applications and tasks outside the
    environment's coverage?
known_failure_modes:
  - Evaluation-pipeline gaming, where the agent attacks the grader rather
    than performing the task.
  - Agents finding environment-specific shortcuts that satisfy checkers
    without the intended competence.
related_entries:
  - benchmark-exploit-auditing
  - agent-trajectory-evaluation
  - swe-bench
  - benchmark-based-evaluation
  - ecological-validity
related_guides:
  - evaluating-agents-and-tool-use
primary_sources:
  - src-xie-2024-osworld
secondary_sources:
  - src-wang-2026-benchjack
source_status: >-
  Reviewed 2026-12-13. The task count, evaluation design, and supported
  operating systems are checked against the introducing paper's arXiv
  abstract. An earlier draft listed resistance to a benchmark-gaming
  exploit as a strength; the audit preprint it appears to refer to reports
  the opposite, a complete exploit followed by a patch, and the entry was
  corrected. That preprint is not peer-reviewed. Claims about scaffold
  sensitivity and run-to-run variance still rest on working research
  reports.
created: 2026-07-31
last_reviewed: 2026-12-13
reviewer: Monica Kodwani
tags:
  - agents
  - computer-use
featured: false
---
