import pytest
from schemas.models import Case, DraftRequest, DraftSentence, AdmissionTypeEnum
from exporters.fhir_claim import export_nhcx_fhir_preauth_bundle

def test_nhcx_fhir_preauth_bundle_structure():
    case = Case(
        id="CASE_FHIR_01",
        patient_reference="PAT-IND-AIIMS-44",
        insurer_or_scheme="PM-JAY",
        scheme_type="PM_JAY",
        procedure_name="Total Knee Replacement",
        procedure_code="SB040",
        admission_type=AdmissionTypeEnum.PLANNED,
        requested_amount=80000.0,
        synthetic=True
    )
    draft = DraftRequest(
        case_id="CASE_FHIR_01",
        title="Pre-Authorization Request",
        clinical_justification=[
            DraftSentence(
                sentence="Patient satisfies PM-JAY SB040 criteria with KL-4 radiographic osteoarthritis.",
                citation_ids=["PMJAY_HBP_2022_01_CHK_005"]
            )
        ]
    )
    
    bundle = export_nhcx_fhir_preauth_bundle(case, draft)
    
    # Assert ABDM / NHCX Rules
    assert bundle["resourceType"] == "Bundle"
    assert bundle["type"] == "collection"
    assert "https://nrces.in/ndhm/fhir/r4/StructureDefinition/ClaimBundle" in bundle["meta"]["profile"]
    assert "+05:30" in bundle["timestamp"], "Timezone must be Indian Standard Time"
    
    # Claim resource checks
    claim_entry = bundle["entry"][0]["resource"]
    assert claim_entry["resourceType"] == "Claim"
    assert claim_entry["use"] == "preauthorization"
    assert claim_entry["total"]["currency"] == "INR"
    assert claim_entry["total"]["value"] == 80000.0
    assert "SB040" in claim_entry["item"][0]["productOrService"]["coding"][0]["code"]

