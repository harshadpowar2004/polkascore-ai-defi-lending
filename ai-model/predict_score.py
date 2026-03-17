import joblib
import numpy as np

# Load trained model
model = joblib.load("credit_model.pkl")

# Example user financial features
# (same number of features as dataset minus target)

sample_user = np.array([[
    20000,  # LIMIT_BAL
    2,      # SEX
    2,      # EDUCATION
    1,      # MARRIAGE
    35,     # AGE
    0, 0, 0, 0, 0, 0,   # PAY_0 to PAY_6
    5000, 4000, 3000, 2000, 1000, 500,   # BILL_AMT1-6
    1000, 1000, 1000, 1000, 1000, 1000    # PAY_AMT1-6
]])

# Get probability of default
prob_default = model.predict_proba(sample_user)[0][1]

# Convert to credit score (0–100)
credit_score = int((1 - prob_default) * 100)

print("Default Probability:", prob_default)
print("Credit Score:", credit_score)