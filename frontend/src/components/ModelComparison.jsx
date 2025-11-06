import React from 'react';
import { 
  ModelComparisonChart, 
  R2ScoreComparisonChart, 
  ErrorMetricsChart 
} from './Charts';

function ModelComparison({ modelResults }) {
  if (!modelResults) {
    return <div className="card">Loading model comparison...</div>;
  }

  const bestModelIndex = modelResults.reduce((maxIndex, model, index, arr) => 
    model.R2_Score > arr[maxIndex].R2_Score ? index : maxIndex, 0
  );

  return (
    <div>
      <div className="card">
        <h2>🤖 Machine Learning Model Comparison</h2>
        <p style={{ fontSize: '1.1rem', color: '#666', marginBottom: '2rem' }}>
          Performance evaluation of four regression algorithms for predicting teen phone addiction scores
        </p>

        {/* Main Model Comparison Chart */}
        <ModelComparisonChart data={modelResults} />
      </div>

      {/* R² Score Line Chart */}
      <div className="card">
        <R2ScoreComparisonChart data={modelResults} />
      </div>

      {/* Error Metrics Chart */}
      <div className="card">
        <ErrorMetricsChart data={modelResults} />
      </div>

      <div className="card">
        <h2>📊 Performance Metrics Explained</h2>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '1rem',
          marginTop: '1rem'
        }}>
          <div style={{ padding: '1rem', background: '#fff3cd', borderRadius: '8px' }}>
            <h4 style={{ color: '#856404' }}>📉 MAE (Mean Absolute Error)</h4>
            <p style={{ color: '#856404', fontSize: '0.95rem', lineHeight: '1.6' }}>
              Average absolute difference between predicted and actual values. Lower is better.
            </p>
          </div>
          <div style={{ padding: '1rem', background: '#d1ecf1', borderRadius: '8px' }}>
            <h4 style={{ color: '#0c5460' }}>📊 RMSE (Root Mean Square Error)</h4>
            <p style={{ color: '#0c5460', fontSize: '0.95rem', lineHeight: '1.6' }}>
              Square root of average squared differences. Penalizes larger errors more. Lower is better.
            </p>
          </div>
          <div style={{ padding: '1rem', background: '#d4edda', borderRadius: '8px' }}>
            <h4 style={{ color: '#155724' }}>📈 R² Score</h4>
            <p style={{ color: '#155724', fontSize: '0.95rem', lineHeight: '1.6' }}>
              Proportion of variance explained by the model (0-1). Higher is better. 1.0 = perfect fit.
            </p>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>📋 Detailed Model Results</h2>
        <div style={{ overflowX: 'auto' }}>
          <table className="model-table">
            <thead>
              <tr>
                <th>Model</th>
                <th>MAE ↓</th>
                <th>RMSE ↓</th>
                <th>R² Score ↑</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {modelResults.map((model, index) => (
                <tr 
                  key={index} 
                  className={index === bestModelIndex ? 'best-model' : ''}
                >
                  <td>
                    <strong>{model.Model}</strong>
                    {index === bestModelIndex && <span style={{ marginLeft: '0.5rem' }}>🏆</span>}
                  </td>
                  <td>{model.MAE.toFixed(4)}</td>
                  <td>{model.RMSE.toFixed(4)}</td>
                  <td>{model.R2_Score.toFixed(4)}</td>
                  <td>
                    {index === bestModelIndex ? (
                      <span style={{ 
                        padding: '0.25rem 0.75rem', 
                        background: '#4CAF50', 
                        color: 'white', 
                        borderRadius: '12px',
                        fontSize: '0.85rem',
                        fontWeight: '600'
                      }}>
                        Best Model
                      </span>
                    ) : (
                      <span style={{ color: '#999' }}>—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <h2>🎯 Model Descriptions</h2>
        <div style={{ display: 'grid', gap: '1rem', marginTop: '1rem' }}>
          <div style={{ 
            padding: '1.5rem', 
            background: '#f8f9fa', 
            borderRadius: '8px',
            borderLeft: '4px solid #667eea'
          }}>
            <h3 style={{ color: '#667eea', marginBottom: '0.5rem' }}>
              Linear Regression
            </h3>
            <p style={{ color: '#555', lineHeight: '1.6' }}>
              A simple yet powerful algorithm that models the relationship between features and target 
              using a linear equation. Best for datasets with linear relationships between variables.
            </p>
          </div>

          <div style={{ 
            padding: '1.5rem', 
            background: '#f8f9fa', 
            borderRadius: '8px',
            borderLeft: '4px solid #4ECDC4'
          }}>
            <h3 style={{ color: '#4ECDC4', marginBottom: '0.5rem' }}>
              Decision Tree Regressor
            </h3>
            <p style={{ color: '#555', lineHeight: '1.6' }}>
              Creates a tree-like model of decisions based on feature values. Can capture non-linear 
              relationships but may overfit without proper tuning.
            </p>
          </div>

          <div style={{ 
            padding: '1.5rem', 
            background: '#f8f9fa', 
            borderRadius: '8px',
            borderLeft: '4px solid #45B7D1'
          }}>
            <h3 style={{ color: '#45B7D1', marginBottom: '0.5rem' }}>
              Random Forest Regressor
            </h3>
            <p style={{ color: '#555', lineHeight: '1.6' }}>
              An ensemble method that combines multiple decision trees to reduce overfitting and 
              improve accuracy. Generally provides robust predictions across various datasets.
            </p>
          </div>

          <div style={{ 
            padding: '1.5rem', 
            background: '#f8f9fa', 
            borderRadius: '8px',
            borderLeft: '4px solid #FFA07A'
          }}>
            <h3 style={{ color: '#FFA07A', marginBottom: '0.5rem' }}>
              K-Nearest Neighbors (KNN)
            </h3>
            <p style={{ color: '#555', lineHeight: '1.6' }}>
              Predicts values based on the average of the k-nearest training examples. Simple and 
              effective but can be sensitive to noisy data and feature scaling.
            </p>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>🏆 Best Model Selection</h2>
        <div style={{ 
          padding: '2rem', 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '12px',
          color: 'white'
        }}>
          <h3 style={{ color: 'white', fontSize: '1.8rem', marginBottom: '1rem' }}>
            {modelResults[bestModelIndex].Model}
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
            <div>
              <p style={{ opacity: 0.9 }}>MAE</p>
              <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                {modelResults[bestModelIndex].MAE.toFixed(4)}
              </p>
            </div>
            <div>
              <p style={{ opacity: 0.9 }}>RMSE</p>
              <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                {modelResults[bestModelIndex].RMSE.toFixed(4)}
              </p>
            </div>
            <div>
              <p style={{ opacity: 0.9 }}>R² Score</p>
              <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                {modelResults[bestModelIndex].R2_Score.toFixed(4)}
              </p>
            </div>
          </div>
          <p style={{ marginTop: '1.5rem', opacity: 0.95, lineHeight: '1.6' }}>
            This model was selected based on the highest R² Score and lowest RMSE, 
            indicating the best balance between accuracy and generalization for predicting 
            teen phone addiction scores.
          </p>
        </div>
      </div>
    </div>
  );
}

export default ModelComparison;
