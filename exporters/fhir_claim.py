import uuid
from datetime import datetime, timezone
from typing import Dict, Any
from schemas.models import DraftRequest, Case

def export_nhcx_fhir_preauth_bundle(case: Case, draft: DraftRequest) -> Dict[str, Any]:
    """
    Exports the finalized DraftRequest and Case into an ABDM / NHCX-aligned 
    HL7 FHIR R4 Collection Bundle with a Pre-Authorization Claim.
    
    Disclaimer: This provides an NHCX-aligned export structure conforming to
    NRCeS ABDM Implementation Guides and does not constitute a certified integration.
    """
    now_ist = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%S+05:30")
    bundle_id = f"ClaimBundle-preauth-{case.id}"
    claim_id = f"Claim-preauth-{case.id}"
    patient_id = f"Patient-{case.patient_reference}"
    org_id = f"Org-{case.insurer_or_scheme.replace(' ', '')}"
    
    justification_texts = " ".join([s.sentence for s in draft.clinical_justification])

    bundle = {
        "resourceType": "Bundle",
        "id": bundle_id,
        "meta": {
            "profile": [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/ClaimBundle"
            ]
        },
        "identifier": {
            "system": "https://irdai.gov.in/preauth",
            "value": case.id
        },
        "type": "collection",
        "timestamp": now_ist,
        "entry": [
            {
                "fullUrl": f"Claim/{claim_id}",
                "resource": {
                    "resourceType": "Claim",
                    "id": claim_id,
                    "meta": {
                        "profile": [
                            "https://nrces.in/ndhm/fhir/r4/StructureDefinition/Claim"
                        ]
                    },
                    "identifier": [
                        {
                            "system": "https://irdai.gov.in",
                            "value": case.id
                        }
                    ],
                    "status": "active",
                    "type": {
                        "coding": [
                            {
                                "system": "http://snomed.info/sct",
                                "code": "737481003",
                                "display": "Inpatient care management (procedure)"
                            }
                        ]
                    },
                    "subType": {
                        "coding": [
                            {
                                "system": "https://nrces.in/ndhm/fhir/r4/CodeSystem/ndhm-claim-subtype-code",
                                "code": case.admission_type.value if hasattr(case.admission_type, 'value') else str(case.admission_type),
                                "display": f"{case.admission_type} Pre-Authorization"
                            }
                        ]
                    },
                    "use": "preauthorization",
                    "patient": {
                        "reference": f"Patient/{patient_id}",
                        "display": case.patient_reference
                    },
                    "created": now_ist,
                    "insurer": {
                        "reference": f"Organization/{org_id}",
                        "display": case.insurer_or_scheme
                    },
                    "provider": {
                        "reference": "Organization/Hospital-Network-Provider",
                        "display": "Empanelled Network Hospital"
                    },
                    "priority": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/processpriority",
                                "code": "normal",
                                "display": "Normal"
                            }
                        ]
                    },
                    "supportingInfo": [
                        {
                            "sequence": 1,
                            "category": {
                                "coding": [
                                    {
                                        "system": "https://nrces.in/ndhm/fhir/r4/CodeSystem/ndhm-support-info-category",
                                        "code": "CLINICAL_JUSTIFICATION",
                                        "display": "Clinical Justification"
                                    }
                                ]
                            },
                            "valueString": justification_texts
                        }
                    ],
                    "diagnosis": [
                        {
                            "sequence": 1,
                            "diagnosisCodeableConcept": {
                                "coding": [
                                    {
                                        "system": "http://hl7.org/fhir/sid/icd-10",
                                        "code": "M17.1",
                                        "display": "Primary osteoarthritis of knee"
                                    }
                                ]
                            }
                        }
                    ],
                    "item": [
                        {
                            "sequence": 1,
                            "productOrService": {
                                "coding": [
                                    {
                                        "system": "https://pmjay.gov.in/package-codes",
                                        "code": case.procedure_code or "SB040",
                                        "display": case.procedure_name
                                    }
                                ]
                            },
                            "net": {
                                "value": float(case.requested_amount),
                                "currency": "INR"
                            }
                        }
                    ],
                    "total": {
                        "value": float(case.requested_amount),
                        "currency": "INR"
                    }
                }
            }
        ]
    }
    return bundle

