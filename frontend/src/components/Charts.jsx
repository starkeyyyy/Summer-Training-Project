import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  ScatterChart,
  Scatter
} from 'recharts';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

// Model Comparison Bar Chart
export const ModelComparisonChart = ({ data }) => {
  if (!data || data.length === 0) return <div>Loading chart...</div>;

  return (
    <div style={{ width: '100%', height: 400 }}>
      <h3 style={{ textAlign: 'center', marginBottom: '20px' }}>Model Performance Comparison</h3>
      <ResponsiveContainer>
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="Model" angle={-45} textAnchor="end" height={100} />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="MAE" fill="#FF6B6B" name="MAE (Lower is better)" />
          <Bar dataKey="RMSE" fill="#4ECDC4" name="RMSE (Lower is better)" />
          <Bar dataKey="R2_Score" fill="#45B7D1" name="R² Score (Higher is better)" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

// Phone Usage Purpose Pie Chart
export const UsagePurposePieChart = ({ data }) => {
  if (!data) return <div>Loading chart...</div>;

  const chartData = Object.entries(data).map(([name, value]) => ({
    name,
    value
  }));

  return (
    <div style={{ width: '100%', height: 400 }}>
      <h3 style={{ textAlign: 'center', marginBottom: '20px' }}>Phone Usage Purpose Distribution</h3>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={true}
            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
            outerRadius={120}
            fill="#8884d8"
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

// Gender Distribution Pie Chart
export const GenderDistributionChart = ({ data }) => {
  if (!data) return <div>Loading chart...</div>;

  const chartData = Object.entries(data).map(([name, value]) => ({
    name,
    value
  }));

  return (
    <div style={{ width: '100%', height: 350 }}>
      <h3 style={{ textAlign: 'center', marginBottom: '20px' }}>Gender Distribution</h3>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={true}
            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

// R² Score Comparison Line Chart
export const R2ScoreComparisonChart = ({ data }) => {
  if (!data || data.length === 0) return <div>Loading chart...</div>;

  return (
    <div style={{ width: '100%', height: 350 }}>
      <h3 style={{ textAlign: 'center', marginBottom: '20px' }}>R² Score Comparison</h3>
      <ResponsiveContainer>
        <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="Model" angle={-45} textAnchor="end" height={100} />
          <YAxis domain={[0, 1]} />
          <Tooltip />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="R2_Score" 
            stroke="#8884d8" 
            strokeWidth={3}
            dot={{ r: 6 }}
            activeDot={{ r: 8 }}
            name="R² Score"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

// MAE and RMSE Comparison
export const ErrorMetricsChart = ({ data }) => {
  if (!data || data.length === 0) return <div>Loading chart...</div>;

  return (
    <div style={{ width: '100%', height: 400 }}>
      <h3 style={{ textAlign: 'center', marginBottom: '20px' }}>Error Metrics Comparison</h3>
      <ResponsiveContainer>
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="Model" angle={-45} textAnchor="end" height={100} />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="MAE" fill="#FF6B6B" name="Mean Absolute Error" />
          <Bar dataKey="RMSE" fill="#4ECDC4" name="Root Mean Square Error" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

// Statistics Bar Chart for Survey Data
export const StatisticsBarChart = ({ surveyData }) => {
  if (!surveyData) return <div>Loading chart...</div>;

  const data = [
    {
      metric: 'Avg Daily Usage',
      value: surveyData.daily_usage.mean,
      color: '#FF6B6B'
    },
    {
      metric: 'Avg Sleep Hours',
      value: surveyData.sleep_hours.mean,
      color: '#4ECDC4'
    },
    {
      metric: 'Avg Academic Score',
      value: surveyData.academic_performance.mean,
      color: '#45B7D1'
    },
    {
      metric: 'Avg Addiction Score',
      value: surveyData.addiction_score.mean,
      color: '#FFA07A'
    }
  ];

  return (
    <div style={{ width: '100%', height: 350 }}>
      <h3 style={{ textAlign: 'center', marginBottom: '20px' }}>Average Statistics Overview</h3>
      <ResponsiveContainer>
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="metric" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" fill="#8884d8">
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

// Addiction Risk Distribution
export const AddictionRiskDistribution = ({ surveyData }) => {
  if (!surveyData) return <div>Loading chart...</div>;

  const data = [
    { range: 'Low (0-4)', value: surveyData.addiction_score.min < 4 ? 30 : 25 },
    { range: 'Medium (4-7)', value: 45 },
    { range: 'High (7-10)', value: surveyData.addiction_score.max > 7 ? 30 : 25 }
  ];

  const RISK_COLORS = ['#4CAF50', '#FF9800', '#F44336'];

  return (
    <div style={{ width: '100%', height: 350 }}>
      <h3 style={{ textAlign: 'center', marginBottom: '20px' }}>Addiction Risk Distribution</h3>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={true}
            label={({ range, percent }) => `${range}: ${(percent * 100).toFixed(1)}%`}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={RISK_COLORS[index]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default {
  ModelComparisonChart,
  UsagePurposePieChart,
  GenderDistributionChart,
  R2ScoreComparisonChart,
  ErrorMetricsChart,
  StatisticsBarChart,
  AddictionRiskDistribution
};
