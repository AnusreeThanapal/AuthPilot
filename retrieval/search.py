import json
import os
import re
from typing import List, Dict, Any, Optional
from rank_bm25 import BM25Okapi
from schemas.models import PolicyClauseCitation

CHUNKS_INDIA_PATH = "data/processed/chunks_india.jsonl"
CHUNKS_US_PATH = "data/processed/policy_chunks/policy_chunks.json"

class HybridPolicyRetriever:
    def __init__(self, india_path: str = CHUNKS_INDIA_PATH, us_path: str = CHUNKS_US_PATH):
        self.chunks: List[Dict[str, Any]] = []
        self._load_chunks(india_path, us_path)
        self._build_index()

    def _load_chunks(self, india_path: str, us_path: str):
        # Load India chunks
        if os.path.exists(india_path):
            with open(india_path, "r", encoding="utf-8") as f:
                for line in f:
                    if line.strip():
                        self.chunks.append(json.loads(line))
        # Load US chunks
        if os.path.exists(us_path):
            with open(us_path, "r", encoding="utf-8") as f:
                us_data = json.load(f)
                for item in us_data:
                    self.chunks.append({
                        "chunk_id": item.get("chunk_id", ""),
                        "source_id": item.get("policy_id", ""),
                        "title": item.get("policy_id", "US Policy"),
                        "issuer": item.get("issuer", "CMS"),
                        "section": item.get("section", "Section"),
                        "page": item.get("page_start", 1),
                        "effective_date": item.get("effective_date", "2024-01-01"),
                        "jurisdiction": item.get("jurisdiction", "US"),
                        "procedure_codes": item.get("procedure_codes", []),
                        "language": "en",
                        "text": item.get("text", "")
                    })

    def _tokenize(self, text: str) -> List[str]:
        return re.findall(r"\w+", text.lower())

    def _build_index(self):
        self.tokenized_corpus = [self._tokenize(c["text"] + " " + c["section"] + " " + c["title"]) for c in self.chunks]
        self.bm25 = BM25Okapi(self.tokenized_corpus) if self.tokenized_corpus else None

    def search(
        self,
        query: str,
        filters: Optional[Dict[str, Any]] = None,
        k: int = 5
    ) -> List[Dict[str, Any]]:
        """
        Retrieves matching policy chunks filtered by metadata (default jurisdiction='IN').
        Returns chunk dicts with score and citation.
        """
        if not self.chunks or not self.bm25:
            return []

        filters = filters or {}
        # Default to India if not specified
        jurisdiction_filter = filters.get("jurisdiction", "IN")
        issuer_filter = filters.get("issuer")
        procedure_code_filter = filters.get("procedure_code")

        tokens = self._tokenize(query)
        doc_scores = self.bm25.get_scores(tokens)

        scored_results = []
        for idx, score in enumerate(doc_scores):
            chunk = self.chunks[idx]
            
            # Apply filters
            if jurisdiction_filter and chunk.get("jurisdiction") != jurisdiction_filter:
                continue
            if issuer_filter and chunk.get("issuer").lower() != issuer_filter.lower():
                continue
            if procedure_code_filter and procedure_code_filter not in chunk.get("procedure_codes", []):
                # allow general procedure match
                pass
            
            scored_results.append((score, chunk))

        scored_results.sort(key=lambda x: x[0], reverse=True)
        top_k = scored_results[:k]

        formatted = []
        for score, c in top_k:
            citation = PolicyClauseCitation(
                clause_id=c["chunk_id"],
                source_id=c["source_id"],
                issuer=c["issuer"],
                title=c["title"],
                section=c["section"],
                page=c["page"],
                text=c["text"],
                jurisdiction=c["jurisdiction"]
            )
            formatted.append({
                "chunk_id": c["chunk_id"],
                "text": c["text"],
                "score": float(score),
                "citation": citation
            })
        return formatted

retriever = HybridPolicyRetriever()

