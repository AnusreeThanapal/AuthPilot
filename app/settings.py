from pydantic_settings import BaseSettings
from typing import Optional

class Settings(BaseSettings):
    app_name: str = "AuthPilot"
    environment: str = "development"
    db_url: str = "sqlite:///./authpilot.sqlite3"
    llm_provider: str = "mock"
    
    # Azure OpenAI
    azure_openai_api_key: Optional[str] = None
    azure_openai_endpoint: Optional[str] = None
    azure_openai_deployment_name: Optional[str] = None
    
    # AWS Bedrock
    aws_access_key_id: Optional[str] = None
    aws_secret_access_key: Optional[str] = None
    aws_region: str = "us-east-1"
    aws_bedrock_model_id: Optional[str] = None
    
    # Security & CORS
    cors_origins: list[str] = ["http://localhost:5173", "http://127.0.0.1:5173"]
    rate_limit_per_minute: int = 60

    class Config:
        env_file = ".env"
        extra = "allow"

settings = Settings()
