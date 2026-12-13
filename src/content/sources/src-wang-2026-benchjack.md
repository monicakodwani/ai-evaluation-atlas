---
id: src-wang-2026-benchjack
title: "Do Androids Dream of Breaking the Game? Systematically Auditing AI Agent Benchmarks with BenchJack"
authors:
  - Hao Wang
  - et al.
year: 2026
source_type: preprint
peer_review_status: not-peer-reviewed
publication: arXiv:2605.12673
url: https://arxiv.org/abs/2605.12673
accessed: 2026-12-13
verification_status: verified
notes: >-
  Preprint (v1, May 2026) describing an automated red-teaming system for
  agent benchmarks. Checked against the arXiv abstract and HTML full text:
  applied to 10 agent benchmarks, reporting 219 distinct flaws across eight
  classes; a nine-line conftest.py that rewrites every test outcome yields
  a 100% resolve rate on SWE-bench Verified (500/500 instances); a separate
  exploit passes 731/731 SWE-bench Pro entries; a complete exploit is
  reported for OSWorld, which the authors' patching pipeline then fully
  patched within three iterations. Not peer-reviewed at the time of access.
related_entries:
  - swe-bench
  - osworld
  - agent-trajectory-evaluation
---
