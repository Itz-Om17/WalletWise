import os
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score
import joblib

# Set random seed for reproducibility
np.random.seed(42)

def generate_synthetic_data(n_samples=5000):
    """
    Generate synthetic user history data to train the recommendation model.
    Features:
    - avg_dist_km: The average distance of routes the user searches for.
    - avg_price_inr: The average price of the routes they actually select.
    - hr_of_day: The typical hour they search/travel (0-23).
    - changes: Average number of transfers they tolerate.
    """
    
    avg_dist_km = np.random.uniform(10, 2000, n_samples)
    
    # hr of day (0-23)
    hr_of_day = np.random.randint(0, 24, n_samples)
    
    # average changes tolerated
    changes = np.random.randint(0, 4, n_samples)

    # User's historical persona preference percentages
    # We will generate a dominant preference for most users
    budget_pct = np.zeros(n_samples)
    fastest_pct = np.zeros(n_samples)
    balanced_pct = np.zeros(n_samples)
    
    labels = []
    avg_price_inr = []
    
    for i in range(n_samples):
        # Assign a historical preference randomly
        pref = np.random.choice(["budget", "fastest", "balanced"])
        if pref == "budget":
            budget_pct[i] = np.random.uniform(0.6, 1.0)
            fastest_pct[i] = np.random.uniform(0, 1.0 - budget_pct[i])
            balanced_pct[i] = 1.0 - budget_pct[i] - fastest_pct[i]
        elif pref == "fastest":
            fastest_pct[i] = np.random.uniform(0.6, 1.0)
            budget_pct[i] = np.random.uniform(0, 1.0 - fastest_pct[i])
            balanced_pct[i] = 1.0 - fastest_pct[i] - budget_pct[i]
        else:
            balanced_pct[i] = np.random.uniform(0.6, 1.0)
            budget_pct[i] = np.random.uniform(0, 1.0 - balanced_pct[i])
            fastest_pct[i] = 1.0 - balanced_pct[i] - budget_pct[i]
        d = avg_dist_km[i]
        h = hr_of_day[i]
        c = changes[i]
        
        # The true label heavily follows their historical preference, but route features matter too
        if fastest_pct[i] > 0.6:
            label = "fastest"
            price = d * np.random.uniform(4.0, 12.0)
        elif budget_pct[i] > 0.6:
            label = "budget"
            price = d * np.random.uniform(0.5, 1.5)
        else:
            label = "balanced"
            price = d * np.random.uniform(2.0, 5.0)
            
        # Add some feature-based overrides (e.g., if it's very cheap, it's budget)
        if price / max(1, d) < 1.0:
            label = "budget"
        if price / max(1, d) > 8.0:
            label = "fastest"
            
        # Add noise
        if np.random.rand() < 0.10:
            label = np.random.choice(["budget", "fastest", "balanced"])
            
        labels.append(label)
        avg_price_inr.append(price)

    df = pd.DataFrame({
        "avg_dist_km": avg_dist_km,
        "avg_price_inr": avg_price_inr,
        "hr_of_day": hr_of_day,
        "changes": changes,
        "budget_pct": budget_pct,
        "fastest_pct": fastest_pct,
        "balanced_pct": balanced_pct,
        "persona": labels
    })
    
    return df

def main():
    print("Generating synthetic data...")
    df = generate_synthetic_data(10000)
    
    X = df[["avg_dist_km", "avg_price_inr", "hr_of_day", "changes", "budget_pct", "fastest_pct", "balanced_pct"]]
    y = df["persona"]
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    print("Training RandomForest model...")
    clf = RandomForestClassifier(n_estimators=100, max_depth=10, random_state=42)
    clf.fit(X_train, y_train)
    
    y_pred = clf.predict(X_test)
    acc = accuracy_score(y_test, y_pred)
    print(f"Model Accuracy on Test Set: {acc*100:.2f}%")
    
    # Save the model
    os.makedirs(os.path.dirname(__file__), exist_ok=True)
    model_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), "recommender.pkl")
    joblib.dump(clf, model_path)
    print(f"Model saved to {model_path}")

if __name__ == "__main__":
    main()
