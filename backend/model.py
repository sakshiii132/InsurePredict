
from pathlib import Path
import joblib

# Get the backend directory
BASE_DIR = Path(__file__).resolve().parent

# Saved model location
MODEL_PATH = BASE_DIR / "models" / "insurance_model.joblib"

# Load trained model
if not MODEL_PATH.exists():
    raise FileNotFoundError(
        f"Trained model not found at: {MODEL_PATH}"
    )

model = joblib.load(MODEL_PATH)

print("Insurance prediction model loaded successfully!")
print("Model path:", MODEL_PATH)
