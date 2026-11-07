from sqlalchemy import Column, String, Integer, UniqueConstraint
from app.database import Base

class ChunkStagingModel(Base):
    __tablename__ = "chunk_staging"
    id = Column(String, primary_key=True, index=True)
    policy_id = Column(String, nullable=False, index=True)
    file_hash = Column(String, nullable=False, index=True)
    page_number = Column(Integer, nullable=False)
    chunk_index = Column(Integer, nullable=False)
    text = Column(String, nullable=False)
    section_label = Column(String, nullable=True)

    __table_args__ = (
        UniqueConstraint('file_hash', 'chunk_index', name='uq_chunk_file_hash_index'),
    )
