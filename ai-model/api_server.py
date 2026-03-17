from fastapi import FastAPI
import joblib
import numpy as np
from pydantic import BaseModel

app = FastAPI()

model = joblib.load("credit_model.pkl")

# Request schema
class Features(BaseModel):
    features: list[float]

@app.get("/")
def home():
    return {"message": "PolkaScore AI Credit Model Running"}

@app.post("/predict")
def predict_score(data: Features):
    features = np.array(data.features).reshape(1, -1)

    prob = model.predict_proba(features)[0][1]
    score = int((1 - prob) * 100)

    return {
        "default_probability": float(prob),
        "credit_score": score
    }