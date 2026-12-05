import json
import os
from schemas.models import (
    Case, ClinicalFacts, PolicyClauseCitation, CoverageCriterionResult,
    ApprovalPrediction, GapItem, DraftRequest, VerificationReport,
    ReviewDecision, AuditEvent
)

MODELS = {
    "Case": Case,
    "ClinicalFacts": ClinicalFacts,
    "PolicyClauseCitation": PolicyClauseCitation,
    "CoverageCriterionResult": CoverageCriterionResult,
    "ApprovalPrediction": ApprovalPrediction,
    "GapItem": GapItem,
    "DraftRequest": DraftRequest,
    "VerificationReport": VerificationReport,
    "ReviewDecision": ReviewDecision,
    "AuditEvent": AuditEvent,
}

OUTPUT_DIR = "schemas/json"

def export_schemas():
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    for name, model in MODELS.items():
        schema_path = os.path.join(OUTPUT_DIR, f"{name}.json")
        with open(schema_path, "w", encoding="utf-8") as f:
            json.dump(model.model_json_schema(), f, indent=2)
        print(f"Exported {name} -> {schema_path}")

if __name__ == "__main__":
    export_schemas()

