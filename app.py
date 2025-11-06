"""
Flask REST API for Teen Phone Addiction Analysis
Serves ML predictions and analysis data to React frontend
"""

from flask import Flask, jsonify, request
from flask_cors import CORS
import pandas as pd
import numpy as np
import joblib
import os
import json
import base64
from io import BytesIO
import matplotlib
matplotlib.use('Agg')  # Use non-interactive backend
import matplotlib.pyplot as plt
import seaborn as sns

app = Flask(__name__)
CORS(app)  # Enable CORS for React frontend

# Global variables to store data and models
models = {}
survey_data = None
results_data = None

def initialize_models():
    """Load or train models on startup"""
    global models, survey_data, results_data
    
    try:
        # Try to load existing data
        if os.path.exists('survey_data.csv'):
            survey_data = pd.read_csv('survey_data.csv')
            print("✓ Loaded survey data")
        
        if os.path.exists('model_results.csv'):
            results_data = pd.read_csv('model_results.csv')
            print("✓ Loaded model results")
        
        # Load the best model
        if os.path.exists('best_model.pkl'):
            models['best'] = joblib.load('best_model.pkl')
            print("✓ Loaded best model")
        else:
            print("⚠ Model not found. Please run ml_analysis.py first.")
            
    except Exception as e:
        print(f"Error loading data: {e}")

@app.route('/')
def home():
    """API home endpoint"""
    return jsonify({
        'message': 'Teen Phone Addiction Analysis API',
        'version': '1.0',
        'endpoints': {
            '/api/data/survey': 'GET - Survey data statistics',
            '/api/data/results': 'GET - Model comparison results',
            '/api/predict': 'POST - Make addiction score prediction',
            '/api/charts/pie': 'GET - Phone usage purpose distribution',
            '/api/charts/comparison': 'GET - Model performance comparison',
            '/api/charts/correlation': 'GET - Feature correlation heatmap'
        }
    })

@app.route('/api/data/survey', methods=['GET'])
def get_survey_data():
    """Get survey data statistics"""
    if survey_data is None:
        return jsonify({'error': 'Survey data not available'}), 404
    
    stats = {
        'total_records': len(survey_data),
        'age_range': {
            'min': int(survey_data['Age'].min()),
            'max': int(survey_data['Age'].max()),
            'mean': float(survey_data['Age'].mean())
        },
        'daily_usage': {
            'min': float(survey_data['Daily_Usage_Hours'].min()),
            'max': float(survey_data['Daily_Usage_Hours'].max()),
            'mean': float(survey_data['Daily_Usage_Hours'].mean())
        },
        'sleep_hours': {
            'min': float(survey_data['Sleep_Hours'].min()),
            'max': float(survey_data['Sleep_Hours'].max()),
            'mean': float(survey_data['Sleep_Hours'].mean())
        },
        'academic_performance': {
            'min': int(survey_data['Academic_Performance'].min()),
            'max': int(survey_data['Academic_Performance'].max()),
            'mean': float(survey_data['Academic_Performance'].mean())
        },
        'addiction_score': {
            'min': float(survey_data['Addiction_Score'].min()),
            'max': float(survey_data['Addiction_Score'].max()),
            'mean': float(survey_data['Addiction_Score'].mean())
        },
        'gender_distribution': survey_data['Gender'].value_counts().to_dict(),
        'purpose_distribution': survey_data['Phone_Usage_Purpose'].value_counts().to_dict()
    }
    
    return jsonify(stats)

@app.route('/api/data/results', methods=['GET'])
def get_model_results():
    """Get model comparison results"""
    if results_data is None:
        return jsonify({'error': 'Results data not available'}), 404
    
    return jsonify(results_data.to_dict(orient='records'))

@app.route('/api/predict', methods=['POST'])
def predict_addiction():
    """Make addiction score prediction"""
    try:
        data = request.json
        
        # Validate input
        required_fields = ['age', 'gender', 'daily_usage_hours', 'sleep_hours', 
                          'academic_performance', 'phone_usage_purpose']
        
        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'Missing field: {field}'}), 400
        
        # Create feature vector
        features = pd.DataFrame([{
            'Age': data['age'],
            'Daily_Usage_Hours': data['daily_usage_hours'],
            'Sleep_Hours': data['sleep_hours'],
            'Academic_Performance': data['academic_performance']
        }])
        
        # One-hot encode categorical variables
        gender_encoding = {
            'Male': [0, 0],
            'Female': [1, 0],
            'Other': [0, 1]
        }
        
        purpose_encoding = {
            'Browsing': [0, 0, 0, 0],
            'Education': [1, 0, 0, 0],
            'Gaming': [0, 1, 0, 0],
            'Other': [0, 0, 1, 0],
            'Social Media': [0, 0, 0, 1]
        }
        
        gender_features = gender_encoding.get(data['gender'], [0, 0])
        purpose_features = purpose_encoding.get(data['phone_usage_purpose'], [0, 0, 0, 0])
        
        # Combine all features
        features['Gender_Male'] = gender_features[0]
        features['Gender_Other'] = gender_features[1]
        features['Phone_Usage_Purpose_Education'] = purpose_features[0]
        features['Phone_Usage_Purpose_Gaming'] = purpose_features[1]
        features['Phone_Usage_Purpose_Other'] = purpose_features[2]
        features['Phone_Usage_Purpose_Social Media'] = purpose_features[3]
        
        # Make prediction
        if 'best' not in models:
            return jsonify({'error': 'Model not loaded'}), 500
        
        prediction = models['best'].predict(features)[0]
        
        # Determine risk level
        if prediction < 4:
            risk_level = 'Low'
            risk_color = '#4CAF50'
        elif prediction < 7:
            risk_level = 'Medium'
            risk_color = '#FF9800'
        else:
            risk_level = 'High'
            risk_color = '#F44336'
        
        return jsonify({
            'addiction_score': float(round(prediction, 2)),
            'risk_level': risk_level,
            'risk_color': risk_color,
            'recommendations': generate_recommendations(prediction, data)
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

def generate_recommendations(score, data):
    """Generate personalized recommendations"""
    recommendations = []
    
    if data['daily_usage_hours'] > 6:
        recommendations.append("Consider reducing daily phone usage to under 6 hours")
    
    if data['sleep_hours'] < 7:
        recommendations.append("Aim for 7-9 hours of sleep per night")
    
    if data['academic_performance'] < 70:
        recommendations.append("Focus on improving academic performance by limiting distractions")
    
    if score >= 7:
        recommendations.append("Consider seeking support from a counselor or mental health professional")
    
    if data['phone_usage_purpose'] == 'Social Media':
        recommendations.append("Try setting specific times for social media instead of constant checking")
    
    if not recommendations:
        recommendations.append("Maintain your current healthy habits!")
    
    return recommendations

@app.route('/api/charts/pie', methods=['GET'])
def get_pie_chart():
    """Generate phone usage purpose pie chart"""
    if survey_data is None:
        return jsonify({'error': 'Survey data not available'}), 404
    
    try:
        fig, ax = plt.subplots(figsize=(10, 8))
        purpose_counts = survey_data['Phone_Usage_Purpose'].value_counts()
        colors = ['#ff9999', '#66b3ff', '#99ff99', '#ffcc99', '#ff99cc']
        
        ax.pie(purpose_counts.values, labels=purpose_counts.index, autopct='%1.1f%%',
               startangle=90, colors=colors, explode=[0.05]*len(purpose_counts))
        ax.set_title('Distribution of Phone Usage Purpose', fontsize=16, fontweight='bold')
        
        # Convert to base64
        buffer = BytesIO()
        plt.savefig(buffer, format='png', dpi=150, bbox_inches='tight')
        buffer.seek(0)
        image_base64 = base64.b64encode(buffer.read()).decode()
        plt.close()
        
        return jsonify({
            'image': f'data:image/png;base64,{image_base64}',
            'data': purpose_counts.to_dict()
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/charts/comparison', methods=['GET'])
def get_comparison_chart():
    """Generate model comparison chart"""
    if results_data is None:
        return jsonify({'error': 'Results data not available'}), 404
    
    try:
        fig, axes = plt.subplots(1, 3, figsize=(18, 6))
        
        metrics = ['MAE', 'RMSE', 'R2_Score']
        titles = ['Mean Absolute Error', 'Root Mean Square Error', 'R² Score']
        colors_map = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A']
        
        for idx, (metric, title) in enumerate(zip(metrics, titles)):
            ax = axes[idx]
            bars = ax.bar(results_data['Model'], results_data[metric], 
                         color=colors_map, edgecolor='black', linewidth=1.5)
            ax.set_title(title, fontsize=12, fontweight='bold')
            ax.set_xlabel('Model', fontsize=10)
            ax.set_ylabel(metric, fontsize=10)
            ax.tick_params(axis='x', rotation=45)
            
            for bar in bars:
                height = bar.get_height()
                ax.text(bar.get_x() + bar.get_width()/2., height,
                       f'{height:.3f}', ha='center', va='bottom', fontsize=9)
        
        plt.tight_layout()
        
        # Convert to base64
        buffer = BytesIO()
        plt.savefig(buffer, format='png', dpi=150, bbox_inches='tight')
        buffer.seek(0)
        image_base64 = base64.b64encode(buffer.read()).decode()
        plt.close()
        
        return jsonify({
            'image': f'data:image/png;base64,{image_base64}'
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/charts/correlation', methods=['GET'])
def get_correlation_chart():
    """Generate correlation heatmap"""
    if survey_data is None:
        return jsonify({'error': 'Survey data not available'}), 404
    
    try:
        # Select numeric columns
        numeric_cols = ['Age', 'Daily_Usage_Hours', 'Sleep_Hours', 
                       'Academic_Performance', 'Addiction_Score']
        correlation_matrix = survey_data[numeric_cols].corr()
        
        fig, ax = plt.subplots(figsize=(10, 8))
        sns.heatmap(correlation_matrix, annot=True, fmt='.2f', cmap='coolwarm', 
                   center=0, square=True, linewidths=1, ax=ax)
        ax.set_title('Feature Correlation Heatmap', fontsize=16, fontweight='bold')
        
        # Convert to base64
        buffer = BytesIO()
        plt.savefig(buffer, format='png', dpi=150, bbox_inches='tight')
        buffer.seek(0)
        image_base64 = base64.b64encode(buffer.read()).decode()
        plt.close()
        
        return jsonify({
            'image': f'data:image/png;base64,{image_base64}',
            'correlation': correlation_matrix.to_dict()
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    print("Starting Flask API server...")
    initialize_models()
    app.run(debug=True, port=5000)
