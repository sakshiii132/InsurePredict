
from typing import Literal

from pydantic import BaseModel, Field


class CustomerInput(BaseModel):
    age: int = Field(ge=18, le=100)
    sex: Literal["male", "female"]
    bmi: float = Field(gt=0, le=70)
    children: int = Field(ge=0, le=10)
    smoker: Literal["yes", "no"]
    region: Literal[
        "northeast",
        "northwest",
        "southeast",
        "southwest"
    ]


class PredictionResponse(BaseModel):
    predicted_charges: float
    currency: str = "USD"
    message: str = "Prediction generated successfully"
