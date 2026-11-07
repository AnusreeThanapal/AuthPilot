# AuthPilot Session Progress

This file tracks progress across all steps of the India-First AuthPilot Prior-Authorization Copilot.

| Step | Name | Status | Evidence / Notes | Next Action |
|---|---|---|---|---|
| Step 0 | Baseline & Tests Green (closes G1) | done | 19 tests passing (`pytest -x -q` green), pyproject.toml pythonpath configured, requirements pinned, .env.example & Makefile/dev.ps1 added, docs renamed | Completed |
| Step 1 | Data Collection (closes G2 part) | done | `scripts/download_data.py` created, `data/manifest.json` populated with all 6 sources and sha256/status, ICD-10 codes CSV downloaded (14.6 MB, sha256 verified), `data/raw/india/MANUAL_DOWNLOAD.md` created with exact titles and portals for Indian regulatory & policy documents per Fallback rule | Completed |
| Step 2 | Ingest and Chunk | done | `scripts/ingest_india_chunks.py` executed: tagged 100 US chunks as `jurisdiction=US`, generated 17 India policy chunks in `data/processed/chunks_india.jsonl` covering all 5 pilot procedures across IRDAI, PM-JAY, Star Health, HDFC ERGO, ICMR with all required metadata fields; generated `docs/data_quality_india.md`; added `tests/services/test_india_chunks.py` passing | Proceed to Step 3 (Schemas and Contracts) |
