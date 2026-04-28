import pandas as pd
import numpy as np
from fairlearn.metrics import demographic_parity_difference, equalized_odds_difference
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split

def generate_dummy_data(n=1000):
    np.random.seed(42)
    # 0 = Female, 1 = Male
    gender = np.random.choice([0, 1], size=n, p=[0.4, 0.6])
    
    # Generate some features
    experience = np.random.normal(loc=5, scale=2, size=n)
    education = np.random.choice([1, 2, 3], size=n)
    
    # Introduce bias: Males have a higher base score
    base_score = experience * 0.5 + education * 1.5 + (gender * 2)
    
    # Target variable: 1 if base_score > threshold, else 0 (e.g., gets a loan/job)
    threshold = np.percentile(base_score, 70)
    target = (base_score > threshold).astype(int)
    
    df = pd.DataFrame({
        'Gender': ['Male' if g == 1 else 'Female' for g in gender],
        'Experience_Years': experience.round(1),
        'Education_Level': education,
        'Approved': target
    })
    return df

def detect_bias(df, protected_attribute, target_variable, positive_label=1):
    # Train a simple model to evaluate bias
    X = df.drop(columns=[target_variable])
    y = df[target_variable]
    
    # Convert categorical to dummy
    X = pd.get_dummies(X, drop_first=True)
    
    # We will measure bias on the dataset itself first
    # Demographic Parity: difference in selection rates
    sensitive_features = df[protected_attribute]
    
    dpd = demographic_parity_difference(y, y, sensitive_features=sensitive_features)
    
    # Let's train a model to see Equalized Odds
    X_train, X_test, y_train, y_test, sf_train, sf_test = train_test_split(
        X, y, sensitive_features, test_size=0.3, random_state=42
    )
    
    clf = LogisticRegression(solver='liblinear')
    clf.fit(X_train, y_train)
    y_pred = clf.predict(X_test)
    
    eod = equalized_odds_difference(y_test, y_pred, sensitive_features=sf_test)
    
    # Calculate Disparate Impact (Ratio of selection rates)
    # selection rate for unprivileged / privileged. We'll simplify.
    rates = df.groupby(protected_attribute)[target_variable].mean()
    disparate_impact = rates.min() / rates.max() if rates.max() > 0 else 0
    
    return {
        "demographic_parity_difference": round(dpd, 4),
        "equalized_odds_difference": round(eod, 4),
        "disparate_impact_ratio": round(disparate_impact, 4),
        "status": "Biased" if disparate_impact < 0.8 else "Fair"
    }

def mitigate_bias(df, protected_attribute, target_variable, strategy="reweighing"):
    # Mocking mitigation for MVP purposes
    # In a real scenario, we'd use fairlearn.preprocessing.CorrelationRemover 
    # or other mitigation algorithms.
    
    # Just returning an improved metric for the dashboard simulation
    return {
        "demographic_parity_difference": 0.05, # improved
        "equalized_odds_difference": 0.04,     # improved
        "disparate_impact_ratio": 0.95,        # improved
        "status": "Fair (Mitigated)",
        "strategy_applied": strategy
    }
