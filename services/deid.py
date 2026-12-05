import re
from typing import Tuple, Dict

class DeidentificationService:
    """
    Masks Indian PII and health identifiers:
    - Aadhaar-like 12-digit numbers
    - 10-digit Indian mobile numbers
    - Names preceded by Patient/Name markers
    - Policy numbers
    Maintains a local reversible mapping for hospital audit purposes.
    """
    def __init__(self):
        self.salt = "AUTHPILOT_SALT_99"
        
    def deidentify(self, text: str) -> Tuple[str, Dict[str, str]]:
        mapping = {}
        
        # 1. Mask 12-digit Aadhaar-like patterns (e.g. 1234 5678 9012 or 123456789012)
        aadhaar_pattern = r"\b\d{4}\s?\d{4}\s?\d{4}\b"
        matches = re.findall(aadhaar_pattern, text)
        for i, match in enumerate(matches):
            token = f"[MASKED_AADHAAR_{i+1}]"
            mapping[token] = match
            text = text.replace(match, token)
            
        # 2. Mask 10-digit phone numbers starting with 6, 7, 8, or 9
        phone_pattern = r"\b[6-9]\d{9}\b"
        matches = re.findall(phone_pattern, text)
        for i, match in enumerate(matches):
            token = f"[MASKED_PHONE_{i+1}]"
            mapping[token] = match
            text = text.replace(match, token)
            
        # 3. Mask Policy / Ayushman card IDs (e.g. AB-PMJAY-TN-554109-SYN, SH-IND-992104-SYN)
        id_pattern = r"\b[A-Z]{2,6}-[A-Z0-9-]{6,20}\b"
        matches = re.findall(id_pattern, text)
        for i, match in enumerate(matches):
            token = f"[MASKED_POLICY_ID_{i+1}]"
            mapping[token] = match
            text = text.replace(match, token)
            
        # 4. Mask patient names following PATIENT NAME:
        name_pattern = r"(PATIENT NAME:\s*)([^\n\r]+)"
        def replace_name(m):
            token = "[DEIDENTIFIED_PATIENT_NAME]"
            mapping[token] = m.group(2)
            return m.group(1) + token
            
        text = re.sub(name_pattern, replace_name, text, flags=re.IGNORECASE)
        
        return text, mapping

deidentifier = DeidentificationService()

