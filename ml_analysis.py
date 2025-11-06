"""
Teen Phone Addiction and Lifestyle Survey Analysis
Complete Machine Learning Analysis Script
"""

# ============================================
# 1. IMPORT LIBRARIES
# ============================================
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import OneHotEncoder
from sklearn.linear_model import LinearRegression
from sklearn.tree import DecisionTreeRegressor
from sklearn.ensemble import RandomForestRegressor
from sklearn.neighbors import KNeighborsRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
import warnings
warnings.filterwarnings('ignore')

# Set style for better visualizations
sns.set_style('whitegrid')
plt.rcParams['figure.figsize'] = (12, 6)

print("="*60)
print("Teen Phone Addiction and Lifestyle Survey Analysis")
print("="*60)

# ============================================
# 2. CREATE MOCK DATASET
# ============================================
print("\n[STEP 1] Creating Mock Dataset...")

np.random.seed(42)  # For reproducibility
n_samples = 500

# Generate base features
age = np.random.randint(13, 20, n_samples)
gender = np.random.choice(['Male', 'Female', 'Other'], n_samples, p=[0.48, 0.48, 0.04])
daily_usage_hours = np.random.uniform(2.0, 10.0, n_samples)
sleep_hours = np.random.uniform(4.0, 9.0, n_samples)
academic_performance = np.random.randint(40, 101, n_samples)
phone_usage_purpose = np.random.choice(
    ['Browsing', 'Gaming', 'Social Media', 'Education', 'Other'],
    n_samples,
    p=[0.20, 0.25, 0.35, 0.15, 0.05]
)

# Generate Addiction Score (target variable)
# Higher usage + Lower sleep + Lower academic performance = Higher addiction
addiction_score = (
    (daily_usage_hours * 0.8) +
    ((10 - sleep_hours) * 0.5) +
    ((100 - academic_performance) * 0.05) +
    np.random.normal(0, 0.5, n_samples)  # Add some noise
)

# Normalize to 1-10 scale
addiction_score = np.clip(addiction_score, 1, 10)
addiction_score = np.round(addiction_score, 2)

# Create DataFrame
df = pd.DataFrame({
    'Age': age,
    'Gender': gender,
    'Daily_Usage_Hours': np.round(daily_usage_hours, 2),
    'Sleep_Hours': np.round(sleep_hours, 2),
    'Academic_Performance': academic_performance,
    'Phone_Usage_Purpose': phone_usage_purpose,
    'Addiction_Score': addiction_score
})

print(f"✓ Mock dataset created with {len(df)} rows")
print(f"✓ Columns: {list(df.columns)}")
print("\nFirst 5 rows of the dataset:")
print(df.head())
print("\nDataset Info:")
print(df.info())
print("\nBasic Statistics:")
print(df.describe())

# ============================================
# 3. DATA PREPROCESSING
# ============================================
print("\n[STEP 2] Data Preprocessing...")

# Identify categorical columns
categorical_columns = ['Gender', 'Phone_Usage_Purpose']
print(f"Categorical columns identified: {categorical_columns}")

# Create a copy for preprocessing
df_processed = df.copy()

# Apply One-Hot Encoding
df_processed = pd.get_dummies(df_processed, columns=categorical_columns, drop_first=True)

print(f"✓ One-Hot Encoding applied")
print(f"✓ New shape after encoding: {df_processed.shape}")
print("\nPreprocessed Data (first 5 rows):")
print(df_processed.head())

# ============================================
# 4. EXPLORATORY DATA ANALYSIS (EDA)
# ============================================
print("\n[STEP 3] Exploratory Data Analysis...")

# Figure 4.4: Phone Usage Purpose Distribution (Pie Chart)
plt.figure(figsize=(10, 8))
purpose_counts = df['Phone_Usage_Purpose'].value_counts()
colors = ['#ff9999', '#66b3ff', '#99ff99', '#ffcc99', '#ff99cc']
plt.pie(purpose_counts.values, labels=purpose_counts.index, autopct='%1.1f%%',
        startangle=90, colors=colors, explode=[0.05]*len(purpose_counts))
plt.title('Distribution of Phone Usage Purpose (Fig. 4.4)', fontsize=16, fontweight='bold')
plt.axis('equal')
plt.tight_layout()
plt.savefig('phone_usage_purpose_pie_chart.png', dpi=300, bbox_inches='tight')
print("✓ Pie chart saved as 'phone_usage_purpose_pie_chart.png'")
plt.show()

# Additional EDA visualizations
fig, axes = plt.subplots(2, 2, figsize=(15, 12))

# Daily Usage Hours Distribution
axes[0, 0].hist(df['Daily_Usage_Hours'], bins=20, color='skyblue', edgecolor='black')
axes[0, 0].set_title('Distribution of Daily Usage Hours', fontweight='bold')
axes[0, 0].set_xlabel('Hours')
axes[0, 0].set_ylabel('Frequency')

# Addiction Score Distribution
axes[0, 1].hist(df['Addiction_Score'], bins=20, color='salmon', edgecolor='black')
axes[0, 1].set_title('Distribution of Addiction Score', fontweight='bold')
axes[0, 1].set_xlabel('Score')
axes[0, 1].set_ylabel('Frequency')

# Sleep Hours vs Addiction Score
axes[1, 0].scatter(df['Sleep_Hours'], df['Addiction_Score'], alpha=0.5, color='green')
axes[1, 0].set_title('Sleep Hours vs Addiction Score', fontweight='bold')
axes[1, 0].set_xlabel('Sleep Hours')
axes[1, 0].set_ylabel('Addiction Score')

# Academic Performance vs Addiction Score
axes[1, 1].scatter(df['Academic_Performance'], df['Addiction_Score'], alpha=0.5, color='purple')
axes[1, 1].set_title('Academic Performance vs Addiction Score', fontweight='bold')
axes[1, 1].set_xlabel('Academic Performance')
axes[1, 1].set_ylabel('Addiction Score')

plt.tight_layout()
plt.savefig('eda_analysis.png', dpi=300, bbox_inches='tight')
print("✓ EDA visualizations saved as 'eda_analysis.png'")
plt.show()

# ============================================
# 5. MODEL PREPARATION
# ============================================
print("\n[STEP 4] Model Preparation...")

# Define features (X) and target (y)
X = df_processed.drop('Addiction_Score', axis=1)
y = df_processed['Addiction_Score']

print(f"✓ Features shape: {X.shape}")
print(f"✓ Target shape: {y.shape}")

# Split data into training (80%) and testing (20%) sets
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

print(f"✓ Training set: {X_train.shape[0]} samples")
print(f"✓ Testing set: {X_test.shape[0]} samples")

# ============================================
# 6. MODEL TRAINING AND EVALUATION
# ============================================
print("\n[STEP 5] Model Training and Evaluation...")

# Define models to evaluate
models = {
    'Linear Regression': LinearRegression(),
    'Decision Tree': DecisionTreeRegressor(random_state=42),
    'Random Forest': RandomForestRegressor(n_estimators=100, random_state=42),
    'K-Nearest Neighbors': KNeighborsRegressor()
}

# Store results
results = []

print("\nTraining and evaluating models...\n")

for model_name, model in models.items():
    print(f"Training {model_name}...")
    
    # Train the model
    model.fit(X_train, y_train)
    
    # Make predictions
    y_pred = model.predict(X_test)
    
    # Calculate metrics
    mae = mean_absolute_error(y_test, y_pred)
    rmse = np.sqrt(mean_squared_error(y_test, y_pred))
    r2 = r2_score(y_test, y_pred)
    
    # Store results
    results.append({
        'Model': model_name,
        'MAE': mae,
        'RMSE': rmse,
        'R2_Score': r2
    })
    
    print(f"  ✓ MAE: {mae:.4f}")
    print(f"  ✓ RMSE: {rmse:.4f}")
    print(f"  ✓ R² Score: {r2:.4f}\n")

# Create results DataFrame
results_df = pd.DataFrame(results)

# ============================================
# 7. RESULTS VISUALIZATION
# ============================================
print("\n[STEP 6] Results Visualization...")

# Figure 4.6: Model Performance Comparison
fig, axes = plt.subplots(1, 3, figsize=(18, 6))

metrics = ['MAE', 'RMSE', 'R2_Score']
titles = ['Mean Absolute Error (MAE)', 'Root Mean Square Error (RMSE)', 'R² Score']
colors_map = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A']

for idx, (metric, title) in enumerate(zip(metrics, titles)):
    ax = axes[idx]
    bars = ax.bar(results_df['Model'], results_df[metric], color=colors_map, edgecolor='black', linewidth=1.5)
    ax.set_title(title, fontsize=14, fontweight='bold')
    ax.set_xlabel('Model', fontsize=12)
    ax.set_ylabel(metric, fontsize=12)
    ax.tick_params(axis='x', rotation=45)
    
    # Add value labels on bars
    for bar in bars:
        height = bar.get_height()
        ax.text(bar.get_x() + bar.get_width()/2., height,
                f'{height:.3f}',
                ha='center', va='bottom', fontsize=10, fontweight='bold')

plt.suptitle('Model Performance Comparison (Fig. 4.6)', fontsize=16, fontweight='bold', y=1.02)
plt.tight_layout()
plt.savefig('model_comparison.png', dpi=300, bbox_inches='tight')
print("✓ Model comparison chart saved as 'model_comparison.png'")
plt.show()

# ============================================
# 8. CONCLUSION
# ============================================
print("\n" + "="*60)
print("FINAL RESULTS")
print("="*60)
print("\nModel Performance Summary:")
print(results_df.to_string(index=False))

# Identify best model
best_model_idx = results_df['R2_Score'].idxmax()
best_model = results_df.loc[best_model_idx]

print("\n" + "="*60)
print("CONCLUSION")
print("="*60)
print(f"\n🏆 Best Performing Model: {best_model['Model']}")
print(f"   - R² Score: {best_model['R2_Score']:.4f}")
print(f"   - RMSE: {best_model['RMSE']:.4f}")
print(f"   - MAE: {best_model['MAE']:.4f}")

print("\n✓ Analysis complete! All visualizations have been saved.")
print("\nKey Findings:")
print("- Phone usage patterns strongly correlate with addiction scores")
print("- Sleep hours and academic performance show inverse relationships")
print("- Machine learning models can effectively predict addiction risk")

# Save the best model (optional)
import joblib
best_model_obj = models[best_model['Model']]
joblib.dump(best_model_obj, 'best_model.pkl')
print("\n✓ Best model saved as 'best_model.pkl'")

# Save processed data and results
results_df.to_csv('model_results.csv', index=False)
df.to_csv('survey_data.csv', index=False)
print("✓ Results saved to 'model_results.csv'")
print("✓ Survey data saved to 'survey_data.csv'")
