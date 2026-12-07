import os
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import pandas as pd

from backend.model import model
from backend.schemas import CustomerInput, PredictionResponse
from backend.database import get_db
from backend.models_db import Customer, Prediction

app = FastAPI(
    title="Medical Insurance Charges Prediction API",
    description="Predict annual medical insurance charges using a trained ML model.",
    version="1.1.0"
)
frontend_url = os.getenv("FRONTEND_URL", "").strip().rstrip("/")

allowed_origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

if frontend_url:
    allowed_origins.append(frontend_url)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
@app.get("/")
def home():
    return {
        "message": "Medical Insurance Prediction API is running",
        "docs": "/docs"
    }


@app.get("/health")
def health(db: Session = Depends(get_db)):
    try:
        db.execute(__import__("sqlalchemy").text("SELECT 1"))
        database_status = "connected"
    except Exception:
        database_status = "disconnected"

    return {
        "status": "healthy" if database_status == "connected" else "degraded",
        "model_loaded": model is not None,
        "database": database_status
    }


@app.post("/predict", response_model=PredictionResponse)
def predict_charges(
    customer: CustomerInput,
    db: Session = Depends(get_db)
):

    # Convert categorical inputs into model features
    is_female = int(customer.sex == "female")
    is_smoker = int(customer.smoker == "yes")

    is_obese = int(customer.bmi >= 30)
    smoker_obese = is_smoker * is_obese
    smoker_bmi = is_smoker * customer.bmi
    age_squared = customer.age ** 2

    # Region encoding
    region_northwest = int(customer.region == "northwest")
    region_southeast = int(customer.region == "southeast")
    region_southwest = int(customer.region == "southwest")

    # Build model input
    input_data = pd.DataFrame([{
        "age": customer.age,
        "is_female": is_female,
        "bmi": customer.bmi,
        "children": customer.children,
        "is_smoker": is_smoker,
        "region_northwest": region_northwest,
        "region_southeast": region_southeast,
        "region_southwest": region_southwest,
        "is_obese": is_obese,
        "smoker_obese": smoker_obese,
        "smoker_bmi": smoker_bmi,
        "age_squared": age_squared
    }])

    # Ensure exact training feature order
    input_data = input_data[model.feature_names_in_]

    # Generate prediction using the existing trained model
    prediction = float(model.predict(input_data)[0])
    rounded_prediction = round(prediction, 2)

    # Save customer and prediction in one transaction
    try:
        db_customer = Customer(
            age=customer.age,
            sex=customer.sex,
            bmi=customer.bmi,
            children=customer.children,
            smoker=customer.smoker,
            region=customer.region
        )

        db.add(db_customer)
        db.flush()

        db_prediction = Prediction(
            customer_id=db_customer.id,
            predicted_charges=rounded_prediction,
            currency="USD"
        )

        db.add(db_prediction)
        db.commit()

    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail="Prediction was generated, but saving it to the database failed."
        )

    return PredictionResponse(
        predicted_charges=rounded_prediction
    )

@app.get("/predictions")
def get_predictions(db: Session = Depends(get_db)):
    records = (
        db.query(Prediction, Customer)
        .join(Customer, Prediction.customer_id == Customer.id)
        .order_by(Prediction.created_at.desc())
        .all()
    )

    predictions = []

    for prediction, customer in records:
        predictions.append({
            "prediction_id": prediction.id,
            "customer_id": customer.id,
            "age": customer.age,
            "sex": customer.sex,
            "bmi": customer.bmi,
            "children": customer.children,
            "smoker": customer.smoker,
            "region": customer.region,
            "predicted_charges": float(prediction.predicted_charges),
            "currency": prediction.currency,
            "created_at": prediction.created_at.isoformat()
            if prediction.created_at else None
        })

    return {
        "total": len(predictions),
        "predictions": predictions
    }
