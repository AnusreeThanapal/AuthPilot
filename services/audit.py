import uuid
from datetime import datetime
from typing import Dict, Any, Optional
from app.database import SessionLocal
from app.models import AuditLogModel

def record_audit_event(
    case_id: str,
    event_type: str,
    actor: str,
    details: Dict[str, Any],
    run_id: Optional[str] = None
) -> str:
    event_id = f"AUD_{uuid.uuid4().hex[:12]}"
    session = SessionLocal()
    try:
        log_entry = AuditLogModel(
            id=event_id,
            case_id=case_id,
            run_id=run_id,
            event_type=event_type,
            actor=actor,
            details=details,
            created_at=datetime.utcnow()
        )
        session.add(log_entry)
        session.commit()
        return event_id
    finally:
        session.close()

