import React from 'react';
import { 
  UsagePurposePieChart, 
  StatisticsBarChart, 
  GenderDistributionChart,
  AddictionRiskDistribution 
} from './Charts';

function Dashboard({ surveyData }) {
  if (!surveyData) {
    return <div className="card">Loading dashboard...</div>;
  }

  return (
    <div>
      <div className="card">
        <h2>📊 Project Overview</h2>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#555' }}>
          This project analyzes teen phone addiction patterns using machine learning. 
          The dataset contains {surveyData.total_records} survey responses from teenagers 
          aged {surveyData.age_range.min}-{surveyData.age_range.max} years, examining their 
          phone usage habits, sleep patterns, academic performance, and addiction levels.
        </p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Surveys</h3>
          <p>{surveyData.total_records}</p>
        </div>
        <div className="stat-card">
          <h3>Avg Daily Usage</h3>
          <p>{surveyData.daily_usage.mean.toFixed(1)} hrs</p>
        </div>
        <div className="stat-card">
          <h3>Avg Sleep Hours</h3>
          <p>{surveyData.sleep_hours.mean.toFixed(1)} hrs</p>
        </div>
        <div className="stat-card">
          <h3>Avg Academic Score</h3>
          <p>{surveyData.academic_performance.mean.toFixed(1)}</p>
        </div>
      </div>

      {/* Statistics Bar Chart */}
      <div className="card">
        <StatisticsBarChart surveyData={surveyData} />
      </div>

      {/* Phone Usage Purpose Chart */}
      <div className="card">
        <UsagePurposePieChart data={surveyData.purpose_distribution} />
        <div style={{ marginTop: '1.5rem' }}>
          <h3>Key Insights:</h3>
          <ul style={{ lineHeight: '1.8', color: '#555' }}>
            <li>🎮 Social Media is the most common usage purpose</li>
            <li>🎯 Gaming shows significant engagement among teens</li>
            <li>📚 Educational usage represents a smaller portion</li>
            <li>🌐 General browsing and other activities round out the distribution</li>
          </ul>
        </div>
      </div>

      {/* Gender Distribution */}
      <div className="card">
        <GenderDistributionChart data={surveyData.gender_distribution} />
      </div>

      {/* Addiction Risk Distribution */}
      <div className="card">
        <AddictionRiskDistribution surveyData={surveyData} />
      </div>

      <div className="card">
        <h2>🎯 Research Findings</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
          <div style={{ padding: '1.5rem', background: '#fff3cd', borderRadius: '8px', borderLeft: '4px solid #ffc107' }}>
            <h4 style={{ marginBottom: '0.5rem', color: '#856404' }}>⚠️ High Usage Alert</h4>
            <p style={{ color: '#856404' }}>
              Teens using phones more than {surveyData.daily_usage.max.toFixed(1)} hours daily 
              show significantly higher addiction scores
            </p>
          </div>
          <div style={{ padding: '1.5rem', background: '#d1ecf1', borderRadius: '8px', borderLeft: '4px solid #17a2b8' }}>
            <h4 style={{ marginBottom: '0.5rem', color: '#0c5460' }}>😴 Sleep Impact</h4>
            <p style={{ color: '#0c5460' }}>
              Less than 7 hours of sleep strongly correlates with higher phone addiction
            </p>
          </div>
          <div style={{ padding: '1.5rem', background: '#d4edda', borderRadius: '8px', borderLeft: '4px solid #28a745' }}>
            <h4 style={{ marginBottom: '0.5rem', color: '#155724' }}>📚 Academic Link</h4>
            <p style={{ color: '#155724' }}>
              Students with better grades tend to have lower addiction scores
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
