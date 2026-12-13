---
id: src-anthropic-2025-petri
title: "Petri: An open-source auditing tool to accelerate AI safety research"
authors: []
organization: Anthropic
year: 2025
source_type: company-publication
peer_review_status: not-peer-reviewed
url: https://www.anthropic.com/research/petri-open-source-auditing
accessed: 2026-12-13
verification_status: verified
notes: >-
  Developer announcement dated 6 October 2025, with a companion technical
  report at alignment.anthropic.com/2025/petri/, both fetched directly.
  Confirms the design (researcher-written seed instructions, an auditor
  agent that plans and interacts with the target model in simulated
  multi-turn scenarios with tools, and a judge that scores transcripts on
  several dimensions), a pilot across 14 frontier models using 111 seed
  instructions, and use of a pre-release version by the UK AI Security
  Institute. The developer calls the pilot metrics provisional and coarse,
  and the technical report lists limitations: transcripts often contain
  cues that the scenario is not a real deployment, the auditor's ability
  to simulate complex environments is limited, and the supplied judge is
  inconsistent in edge cases. All claims are the developer's own. A
  related May 2026 post about donating the tool was seen by title only
  and not read.
related_entries:
  - automated-auditing-agents
  - evaluation-awareness
---
