# AuthPilot: India-First Roadmap

This roadmap outlines the phased implementation of AuthPilot as an India-first health-insurance authorization and claims intelligence system.

## PHASE 1: India + international data foundation
Establish the dual-layer data repositories. Set up the schema for Indian regulatory and policy data, while maintaining the existing US/CMS data as a secondary benchmark.

## PHASE 2: Indian policy corpus + Policy Reader
Collect and ingest primary Indian sources (IRDAI, NHA, PM-JAY, TPA guidelines). Develop the Agentic Policy Reader to parse, understand, and extract rules from these specific documents.

## PHASE 3: Indian clinical extraction + eligibility reasoning
Develop agents to process Indian clinical documentation formats. Implement Policy-Based Eligibility reasoning to determine if extracted evidence satisfies policy criteria.

## PHASE 4: Indian structured feature engineering
Engineer jurisdiction-specific ML features (e.g., PM-JAY package codes, waiting-period flags) ensuring strict adherence to the rule: only use features available *before* the decision outcome.

## PHASE 5: Approval/claim outcome classifier
Train and evaluate the LightGBM models specifically on Indian data. Establish strict separation from international data to prevent domain shift and target leakage.

## PHASE 6: Authorization/claim drafting
Implement the generation of structured authorization requests and claim rationales based on verified evidence and policy rules.

## PHASE 7: Verifier + evidence checking
Develop the Verifier layer to audit the drafted outputs, ensuring no hallucinations and strict policy grounding.

## PHASE 8: LangGraph orchestration
Integrate the Policy Reader, Extractor, Drafter, and Verifier into a cohesive agentic workflow using LangGraph.

## PHASE 9: FastAPI + React
Build the API layer and the user interface to interact with the orchestration layer.

## PHASE 10: India-first evaluation
Conduct comprehensive evaluation of the system using the Indian synthetic/real dataset (targeting 70-80% of total evaluation data).

## PHASE 11: International benchmark
Run the secondary evaluation using US/CMS data (20-30% of evaluation data) to test architecture generalization and compare cross-jurisdiction performance.

## PHASE 12: Final comparison + documentation
Publish the final research findings, detailing the system's performance on the primary Indian jurisdiction and insights from the international benchmark.
