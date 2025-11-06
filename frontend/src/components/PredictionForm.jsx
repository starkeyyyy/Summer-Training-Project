import React, { useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000';

function PredictionForm() {
  const [formData, setFormData] = useState({
    age: 16,
    gender: 'Male',
    daily_usage_hours: 5.0,
    sleep_hours: 7.0,
    academic_performance: 75,
    phone_usage_purpose: 'Social Media'
  });
  
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'age' || name === 'academic_performance' ? parseInt(value) : 
              name === 'daily_usage_hours' || name === 'sleep_hours' ? parseFloat(value) : 
              value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      const response = await axios.post(`${API_URL}/api/predict`, formData);
      setPrediction(response.data);
    } catch (err) {
      setError('Failed to make prediction. Please ensure the backend is running.');
      console.error('Prediction error:', err);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      age: 16,
      gender: 'Male',
      daily_usage_hours: 5.0,
      sleep_hours: 7.0,
      academic_performance: 75,
      phone_usage_purpose: 'Social Media'
    });
    setPrediction(null);
    setError(null);
  };

  return (
    <div className="card prediction-form">
      <h2>🔮 Predict Addiction Score</h2>
      <p style={{ color: '#666', marginBottom: '2rem' }}>
        Enter lifestyle information to predict phone addiction risk
      </p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="age">Age (13-19)</label>
          <input
            type="number"
            id="age"
            name="age"
            min="13"
            max="19"
            value={formData.age}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="gender">Gender</label>
          <select
            id="gender"
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            required
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="daily_usage_hours">Daily Phone Usage (hours)</label>
          <input
            type="number"
            id="daily_usage_hours"
            name="daily_usage_hours"
            min="0"
            max="24"
            step="0.5"
            value={formData.daily_usage_hours}
            onChange={handleChange}
            required
          />
          <small style={{ color: '#666', fontSize: '0.9rem' }}>
            Current: {formData.daily_usage_hours} hours/day
          </small>
        </div>

        <div className="form-group">
          <label htmlFor="sleep_hours">Sleep Hours per Night</label>
          <input
            type="number"
            id="sleep_hours"
            name="sleep_hours"
            min="0"
            max="24"
            step="0.5"
            value={formData.sleep_hours}
            onChange={handleChange}
            required
          />
          <small style={{ color: '#666', fontSize: '0.9rem' }}>
            Current: {formData.sleep_hours} hours/night
          </small>
        </div>

        <div className="form-group">
          <label htmlFor="academic_performance">Academic Performance (0-100)</label>
          <input
            type="number"
            id="academic_performance"
            name="academic_performance"
            min="0"
            max="100"
            value={formData.academic_performance}
            onChange={handleChange}
            required
          />
          <small style={{ color: '#666', fontSize: '0.9rem' }}>
            Current score: {formData.academic_performance}%
          </small>
        </div>

        <div className="form-group">
          <label htmlFor="phone_usage_purpose">Primary Phone Usage Purpose</label>
          <select
            id="phone_usage_purpose"
            name="phone_usage_purpose"
            value={formData.phone_usage_purpose}
            onChange={handleChange}
            required
          >
            <option value="Browsing">Browsing</option>
            <option value="Gaming">Gaming</option>
            <option value="Social Media">Social Media</option>
            <option value="Education">Education</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <button type="submit" className="submit-button" disabled={loading}>
            {loading ? '⏳ Predicting...' : '🔮 Predict Addiction Score'}
          </button>
          <button 
            type="button" 
            onClick={resetForm} 
            style={{ 
              padding: '1rem', 
              background: '#6c757d', 
              color: 'white', 
              border: 'none', 
              borderRadius: '8px', 
              cursor: 'pointer',
              fontWeight: '600'
            }}
          >
            🔄 Reset
          </button>
        </div>
      </form>

      {error && (
        <div style={{ 
          marginTop: '2rem', 
          padding: '1rem', 
          background: '#f8d7da', 
          borderRadius: '8px',
          color: '#721c24',
          borderLeft: '4px solid #f5c6cb'
        }}>
          ⚠️ {error}
        </div>
      )}

      {prediction && (
        <div 
          className="prediction-result" 
          style={{ borderLeftColor: prediction.risk_color }}
        >
          <h3>Prediction Results</h3>
          
          <div style={{ textAlign: 'center' }}>
            <div className="score-display" style={{ color: prediction.risk_color }}>
              {prediction.addiction_score}
            </div>
            <p style={{ fontSize: '1.2rem', color: '#666' }}>Addiction Score (0-10 scale)</p>
            
            <div 
              className="risk-badge" 
              style={{ 
                backgroundColor: prediction.risk_color,
                color: 'white'
              }}
            >
              {prediction.risk_level} Risk
            </div>
          </div>

          <div className="recommendations">
            <h3>💡 Personalized Recommendations</h3>
            <ul>
              {prediction.recommendations.map((rec, index) => (
                <li key={index}>{rec}</li>
              ))}
            </ul>
          </div>

          <div style={{ 
            marginTop: '1.5rem', 
            padding: '1rem', 
            background: '#e7f3ff', 
            borderRadius: '8px',
            borderLeft: '4px solid #2196F3'
          }}>
            <h4 style={{ color: '#1976D2', marginBottom: '0.5rem' }}>ℹ️ Understanding Your Score</h4>
            <ul style={{ lineHeight: '1.8', color: '#555', listStyle: 'none', padding: 0 }}>
              <li>• <strong>0-3:</strong> Low risk - Healthy phone usage habits</li>
              <li>• <strong>4-6:</strong> Medium risk - Consider moderating usage</li>
              <li>• <strong>7-10:</strong> High risk - Intervention recommended</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default PredictionForm;
