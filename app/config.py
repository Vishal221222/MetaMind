from urllib.parse import quote_plus
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    TIDB_HOST: str
    TIDB_PORT: int = 4000
    TIDB_USER: str
    TIDB_PASSWORD: str
    TIDB_DATABASE: str = "MetaMind"

    SECRET_KEY: str
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60

    OPENAI_API_KEY: str

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    @property
    def database_url(self) -> str:
        return (
            f"mysql+pymysql://{quote_plus(self.TIDB_USER)}:{quote_plus(self.TIDB_PASSWORD)}"
            f"@{self.TIDB_HOST}:{self.TIDB_PORT}/{self.TIDB_DATABASE}"
        )


settings = Settings()