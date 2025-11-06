import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Dashboard from './components/Dashboard';
import PredictionForm from './components/PredictionForm';
import ModelComparison from './components/ModelComparison';
import Statistics from './components/Statistics';
import './App.css';

const API_URL = 'http://localhost:5000';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [surveyData, setSurveyData] = useState(null);
  const [modelResults, setModelResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [surveyResponse, resultsResponse] = await Promise.all([
        axios.get(`${API_URL}/api/data/survey`),
        axios.get(`${API_URL}/api/data/results`)
      ]);
      
      setSurveyData(surveyResponse.data);
      setModelResults(resultsResponse.data);
      setError(null);
    } catch (err) {
      setError('Failed to load data. Please ensure the Flask backend is running.');
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <div className="header-content">
          <h1>📱 Teen Phone Addiction Analysis</h1>
          <p>Machine Learning Based Lifestyle Survey Analysis</p>
        </div>
      </header>

      <nav className="tab-navigation">
        <button 
          className={activeTab === 'dashboard' ? 'active' : ''}
          onClick={() => setActiveTab('dashboard')}
        >
          📊 Dashboard
        </button>
        <button 
          className={activeTab === 'predict' ? 'active' : ''}
          onClick={() => setActiveTab('predict')}
        >
          🔮 Predict Addiction
        </button>
        <button 
          className={activeTab === 'models' ? 'active' : ''}
          onClick={() => setActiveTab('models')}
        >
          🤖 Model Comparison
        </button>
        <button 
          className={activeTab === 'stats' ? 'active' : ''}
          onClick={() => setActiveTab('stats')}
        >
          📈 Statistics
        </button>
      </nav>

      <main className="app-content">
        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Loading data...</p>
          </div>
        ) : error ? (
          <div className="error-container">
            <h2>⚠️ Error</h2>
            <p>{error}</p>
            <button onClick={fetchData} className="retry-button">
              🔄 Retry
            </button>
          </div>
        ) : (
          <>
            {activeTab === 'dashboard' && <Dashboard surveyData={surveyData} />}
            {activeTab === 'predict' && <PredictionForm />}
            {activeTab === 'models' && <ModelComparison modelResults={modelResults} />}
            {activeTab === 'stats' && <Statistics surveyData={surveyData} />}
          </>
        )}
      </main>

      <footer className="app-footer">
        <p>© 2025 Teen Phone Addiction Analysis Project | Machine Learning Research</p>
      </footer>
    </div>
  );
}

export default App;
