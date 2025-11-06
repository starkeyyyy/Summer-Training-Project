import React from 'react';

function Statistics({ surveyData }) {
  if (!surveyData) {
    return <div className="card">Loading statistics...</div>;
  }

  return (
    <div>
      <div className="card">
        <h2>📈 Comprehensive Survey Statistics</h2>
        <p style={{ fontSize: '1.1rem', color: '#666', marginBottom: '2rem' }}>
          Detailed statistical analysis of {surveyData.total_records} survey responses
        </p>
      </div>

      <div className="card">
        <h3>👥 Demographic Distribution</h3>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '1rem',
          marginTop: '1rem'
        }}>
          {Object.entries(surveyData.gender_distribution).map(([gender, count]) => (
            <div 
              key={gender}
              style={{ 
                padding: '1.5rem', 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                borderRadius: '12px',
                color: 'white',
                textAlign: 'center'
              }}
            >
              <h4 style={{ color: 'white', marginBottom: '0.5rem', fontSize: '1rem' }}>
                {gender}
              </h4>
              <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{count}</p>
              <p style={{ opacity: 0.9, fontSize: '0.9rem' }}>
                {((count / surveyData.total_records) * 100).toFixed(1)}%
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h3>📱 Phone Usage Purpose Breakdown</h3>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', 
          gap: '1rem',
          marginTop: '1rem'
        }}>
          {Object.entries(surveyData.purpose_distribution)
            .sort(([, a], [, b]) => b - a)
            .map(([purpose, count]) => {
              const percentage = ((count / surveyData.total_records) * 100).toFixed(1);
              const colors = {
                'Social Media': '#e74c3c',
                'Gaming': '#3498db',
                'Browsing': '#9b59b6',
                'Education': '#2ecc71',
                'Other': '#95a5a6'
              };
              
              return (
                <div 
                  key={purpose}
                  style={{ 
                    padding: '1.5rem', 
                    background: 'white',
                    border: `3px solid ${colors[purpose] || '#95a5a6'}`,
                    borderRadius: '12px',
                    textAlign: 'center'
                  }}
                >
                  <h4 style={{ color: colors[purpose] || '#95a5a6', marginBottom: '0.5rem' }}>
                    {purpose}
                  </h4>
                  <p style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#333' }}>
                    {count}
                  </p>
                  <div style={{ 
                    marginTop: '0.5rem',
                    background: '#f0f0f0',
                    borderRadius: '10px',
                    height: '8px',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      width: `${percentage}%`,
                      height: '100%',
                      background: colors[purpose] || '#95a5a6',
                      transition: 'width 1s ease'
                    }}></div>
                  </div>
                  <p style={{ marginTop: '0.5rem', color: '#666', fontSize: '0.9rem' }}>
                    {percentage}% of total
                  </p>
                </div>
              );
            })}
        </div>
      </div>

      <div className="card">
        <h3>📊 Age Distribution Statistics</h3>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '1rem',
          marginTop: '1rem'
        }}>
          <div style={{ padding: '1.5rem', background: '#fff3cd', borderRadius: '8px' }}>
            <h4 style={{ color: '#856404', marginBottom: '0.5rem' }}>Minimum Age</h4>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#856404' }}>
              {surveyData.age_range.min}
            </p>
          </div>
          <div style={{ padding: '1.5rem', background: '#d1ecf1', borderRadius: '8px' }}>
            <h4 style={{ color: '#0c5460', marginBottom: '0.5rem' }}>Average Age</h4>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#0c5460' }}>
              {surveyData.age_range.mean.toFixed(1)}
            </p>
          </div>
          <div style={{ padding: '1.5rem', background: '#d4edda', borderRadius: '8px' }}>
            <h4 style={{ color: '#155724', marginBottom: '0.5rem' }}>Maximum Age</h4>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#155724' }}>
              {surveyData.age_range.max}
            </p>
          </div>
        </div>
      </div>

      <div className="card">
        <h3>⏰ Daily Phone Usage Statistics</h3>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '1rem',
          marginTop: '1rem'
        }}>
          <div style={{ padding: '1.5rem', background: '#f0f8ff', borderRadius: '8px', border: '2px solid #4169e1' }}>
            <h4 style={{ color: '#4169e1', marginBottom: '0.5rem' }}>Minimum</h4>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#4169e1' }}>
              {surveyData.daily_usage.min.toFixed(1)} hrs
            </p>
          </div>
          <div style={{ padding: '1.5rem', background: '#fff0f5', borderRadius: '8px', border: '2px solid #ff1493' }}>
            <h4 style={{ color: '#ff1493', marginBottom: '0.5rem' }}>Average</h4>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ff1493' }}>
              {surveyData.daily_usage.mean.toFixed(1)} hrs
            </p>
          </div>
          <div style={{ padding: '1.5rem', background: '#fff5ee', borderRadius: '8px', border: '2px solid #ff4500' }}>
            <h4 style={{ color: '#ff4500', marginBottom: '0.5rem' }}>Maximum</h4>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ff4500' }}>
              {surveyData.daily_usage.max.toFixed(1)} hrs
            </p>
          </div>
        </div>
        <div style={{ 
          marginTop: '1rem', 
          padding: '1rem', 
          background: '#ffe4e1', 
          borderRadius: '8px',
          borderLeft: '4px solid #ff6347'
        }}>
          <p style={{ color: '#8b0000', lineHeight: '1.6' }}>
            ⚠️ <strong>Health Alert:</strong> The average daily usage of {surveyData.daily_usage.mean.toFixed(1)} 
            hours may indicate concerning phone dependency among teenagers. WHO recommends limiting screen time.
          </p>
        </div>
      </div>

      <div className="card">
        <h3>😴 Sleep Hours Analysis</h3>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '1rem',
          marginTop: '1rem'
        }}>
          <div style={{ padding: '1.5rem', background: '#e6f3ff', borderRadius: '8px', border: '2px solid #0066cc' }}>
            <h4 style={{ color: '#0066cc', marginBottom: '0.5rem' }}>Minimum</h4>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#0066cc' }}>
              {surveyData.sleep_hours.min.toFixed(1)} hrs
            </p>
          </div>
          <div style={{ padding: '1.5rem', background: '#e6ffe6', borderRadius: '8px', border: '2px solid #009900' }}>
            <h4 style={{ color: '#009900', marginBottom: '0.5rem' }}>Average</h4>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#009900' }}>
              {surveyData.sleep_hours.mean.toFixed(1)} hrs
            </p>
          </div>
          <div style={{ padding: '1.5rem', background: '#f0e6ff', borderRadius: '8px', border: '2px solid #9900cc' }}>
            <h4 style={{ color: '#9900cc', marginBottom: '0.5rem' }}>Maximum</h4>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#9900cc' }}>
              {surveyData.sleep_hours.max.toFixed(1)} hrs
            </p>
          </div>
        </div>
        <div style={{ 
          marginTop: '1rem', 
          padding: '1rem', 
          background: '#e7f3ff', 
          borderRadius: '8px',
          borderLeft: '4px solid #2196F3'
        }}>
          <p style={{ color: '#0d47a1', lineHeight: '1.6' }}>
            ℹ️ <strong>Sleep Recommendation:</strong> Teenagers need 8-10 hours of sleep per night for 
            optimal health and development. Current average of {surveyData.sleep_hours.mean.toFixed(1)} hours 
            {surveyData.sleep_hours.mean < 8 ? ' is below the recommended range.' : ' is within healthy range.'}
          </p>
        </div>
      </div>

      <div className="card">
        <h3>📚 Academic Performance Statistics</h3>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '1rem',
          marginTop: '1rem'
        }}>
          <div style={{ padding: '1.5rem', background: '#ffebee', borderRadius: '8px', border: '2px solid #f44336' }}>
            <h4 style={{ color: '#f44336', marginBottom: '0.5rem' }}>Minimum Score</h4>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#f44336' }}>
              {surveyData.academic_performance.min}%
            </p>
          </div>
          <div style={{ padding: '1.5rem', background: '#fff9c4', borderRadius: '8px', border: '2px solid #ffc107' }}>
            <h4 style={{ color: '#f57f17', marginBottom: '0.5rem' }}>Average Score</h4>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#f57f17' }}>
              {surveyData.academic_performance.mean.toFixed(1)}%
            </p>
          </div>
          <div style={{ padding: '1.5rem', background: '#e8f5e9', borderRadius: '8px', border: '2px solid #4caf50' }}>
            <h4 style={{ color: '#4caf50', marginBottom: '0.5rem' }}>Maximum Score</h4>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#4caf50' }}>
              {surveyData.academic_performance.max}%
            </p>
          </div>
        </div>
      </div>

      <div className="card">
        <h3>🎯 Addiction Score Overview</h3>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '1rem',
          marginTop: '1rem'
        }}>
          <div style={{ padding: '1.5rem', background: '#e8f5e9', borderRadius: '8px', border: '2px solid #4CAF50' }}>
            <h4 style={{ color: '#4CAF50', marginBottom: '0.5rem' }}>Lowest Score</h4>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#4CAF50' }}>
              {surveyData.addiction_score.min.toFixed(2)}
            </p>
            <p style={{ fontSize: '0.9rem', color: '#2e7d32' }}>Healthy Range</p>
          </div>
          <div style={{ padding: '1.5rem', background: '#fff3e0', borderRadius: '8px', border: '2px solid #FF9800' }}>
            <h4 style={{ color: '#FF9800', marginBottom: '0.5rem' }}>Average Score</h4>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#FF9800' }}>
              {surveyData.addiction_score.mean.toFixed(2)}
            </p>
            <p style={{ fontSize: '0.9rem', color: '#e65100' }}>Moderate Risk</p>
          </div>
          <div style={{ padding: '1.5rem', background: '#ffebee', borderRadius: '8px', border: '2px solid #F44336' }}>
            <h4 style={{ color: '#F44336', marginBottom: '0.5rem' }}>Highest Score</h4>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#F44336' }}>
              {surveyData.addiction_score.max.toFixed(2)}
            </p>
            <p style={{ fontSize: '0.9rem', color: '#c62828' }}>High Risk</p>
          </div>
        </div>
      </div>

      <div className="card">
        <h3>🔍 Key Statistical Insights</h3>
        <div style={{ display: 'grid', gap: '1rem', marginTop: '1rem' }}>
          <div style={{ 
            padding: '1.5rem', 
            background: '#f3e5f5', 
            borderRadius: '8px',
            borderLeft: '4px solid #9c27b0'
          }}>
            <h4 style={{ color: '#9c27b0', marginBottom: '0.5rem' }}>
              📊 Sample Size Reliability
            </h4>
            <p style={{ color: '#555', lineHeight: '1.6' }}>
              With {surveyData.total_records} survey responses, this dataset provides statistically 
              significant insights into teen phone addiction patterns and behaviors.
            </p>
          </div>

          <div style={{ 
            padding: '1.5rem', 
            background: '#e1f5fe', 
            borderRadius: '8px',
            borderLeft: '4px solid #03a9f4'
          }}>
            <h4 style={{ color: '#03a9f4', marginBottom: '0.5rem' }}>
              ⚖️ Data Distribution
            </h4>
            <p style={{ color: '#555', lineHeight: '1.6' }}>
              The dataset shows varied distributions across all metrics, ensuring diverse representation 
              of teen lifestyle patterns and phone usage behaviors.
            </p>
          </div>

          <div style={{ 
            padding: '1.5rem', 
            background: '#fff3e0', 
            borderRadius: '8px',
            borderLeft: '4px solid #ff9800'
          }}>
            <h4 style={{ color: '#ff9800', marginBottom: '0.5rem' }}>
              🎯 Prediction Accuracy
            </h4>
            <p style={{ color: '#555', lineHeight: '1.6' }}>
              The comprehensive feature set enables machine learning models to accurately predict 
              addiction scores, helping identify at-risk individuals early.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Statistics;
