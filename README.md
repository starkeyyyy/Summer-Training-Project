# 📱 Teen Phone Addiction and Lifestyle Survey Analysis

A full-stack MERN application that uses Machine Learning to analyze teen phone addiction patterns and predict addiction scores based on lifestyle factors.

## 🌟 Project Overview

This project performs comprehensive analysis of teen phone addiction using:
- **Backend**: Python with Flask, Pandas, NumPy, Scikit-learn, Matplotlib
- **Frontend**: React.js with interactive visualizations
- **Machine Learning**: 4 regression models (Linear Regression, Decision Tree, Random Forest, KNN)
- **Features**: Real-time predictions, statistical analysis, data visualizations

## 📂 Project Structure

```
Project/
│
├── ml_analysis.py          # Complete ML analysis script
├── app.py                  # Flask REST API backend
├── requirements.txt        # Python dependencies
│
├── frontend/               # React frontend application
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.js
│   │   │   ├── PredictionForm.js
│   │   │   ├── ModelComparison.js
│   │   │   └── Statistics.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
│
└── README.md               # This file
```

## 🚀 Getting Started

### Prerequisites

- Python 3.8 or higher
- Node.js 14 or higher
- npm or yarn

### Installation

#### 1. Clone or Navigate to Project Directory

```bash
cd "c:\Users\tanis\OneDrive\Desktop\MERN\Project"
```

#### 2. Install Python Dependencies

```bash
pip install pandas numpy matplotlib seaborn scikit-learn flask flask-cors joblib
```

Or create a `requirements.txt` file and run:

```bash
pip install -r requirements.txt
```

#### 3. Install Frontend Dependencies

```bash
cd frontend
npm install
```

## 📊 Running the Application

### Step 1: Generate Mock Data and Train Models

First, run the ML analysis script to create the dataset and train models:

```bash
python ml_analysis.py
```

This will:
- Create a mock dataset with 500 survey responses
- Perform data preprocessing and EDA
- Train 4 ML models
- Generate visualizations (pie charts, comparison charts)
- Save the best model as `best_model.pkl`
- Output: `survey_data.csv`, `model_results.csv`, and chart images

**Expected Output:**
- ✓ Mock dataset created
- ✓ EDA visualizations saved
- ✓ Models trained and evaluated
- ✓ Best model saved

### Step 2: Start the Flask Backend

In the project root directory, run:

```bash
python app.py
```

The Flask API will start on `http://localhost:5000`

**Backend Endpoints:**
- `GET /` - API information
- `GET /api/data/survey` - Survey statistics
- `GET /api/data/results` - Model comparison results
- `POST /api/predict` - Make addiction score predictions
- `GET /api/charts/pie` - Phone usage pie chart
- `GET /api/charts/comparison` - Model comparison chart
- `GET /api/charts/correlation` - Correlation heatmap

### Step 3: Start the React Frontend

Open a new terminal window, navigate to the frontend directory, and start the React app:

```bash
cd frontend
npm start
```

The React app will automatically open in your browser at `http://localhost:3000`

## 🎯 Features

### 1. Dashboard Tab 📊
- Project overview and statistics
- Phone usage purpose pie chart
- Feature correlation heatmap
- Key research findings

### 2. Predict Addiction Tab 🔮
- Interactive form to input lifestyle data
- Real-time addiction score prediction
- Risk level assessment (Low/Medium/High)
- Personalized recommendations

### 3. Model Comparison Tab 🤖
- Performance metrics for all 4 models
- Visual comparison charts
- Detailed model descriptions
- Best model highlight

### 4. Statistics Tab 📈
- Comprehensive demographic analysis
- Phone usage breakdown
- Age, sleep, and academic statistics
- Addiction score distribution

## 🧪 Machine Learning Models

The project compares four regression algorithms:

1. **Linear Regression** - Simple linear relationship modeling
2. **Decision Tree Regressor** - Non-linear pattern recognition
3. **Random Forest Regressor** - Ensemble method (100 trees)
4. **K-Nearest Neighbors** - Distance-based predictions

**Evaluation Metrics:**
- MAE (Mean Absolute Error) - Lower is better
- RMSE (Root Mean Square Error) - Lower is better
- R² Score - Higher is better (0-1 scale)

## 📈 Dataset Features

The mock dataset includes:
- **Age**: 13-19 years
- **Gender**: Male, Female, Other
- **Daily Usage Hours**: 2.0-10.0 hours
- **Sleep Hours**: 4.0-9.0 hours
- **Academic Performance**: 40-100 score
- **Phone Usage Purpose**: Browsing, Gaming, Social Media, Education, Other
- **Addiction Score**: 1-10 (target variable)

## 🔧 Troubleshooting

### Backend Issues

**Problem**: `Module not found` error
```bash
# Solution: Install missing dependencies
pip install [missing-module-name]
```

**Problem**: `Model not found` error
```bash
# Solution: Run ml_analysis.py first to generate models
python ml_analysis.py
```

**Problem**: Port 5000 already in use
```bash
# Solution: Change port in app.py
app.run(debug=True, port=5001)
```

### Frontend Issues

**Problem**: `npm install` fails
```bash
# Solution: Clear cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

**Problem**: CORS errors
- Ensure Flask backend is running
- Check that Flask-CORS is installed: `pip install flask-cors`

**Problem**: Connection refused
- Verify Flask backend is running on port 5000
- Check API_URL in frontend components matches backend port

## 📦 Python Requirements

```txt
pandas>=1.5.0
numpy>=1.23.0
matplotlib>=3.5.0
seaborn>=0.12.0
scikit-learn>=1.2.0
flask>=2.3.0
flask-cors>=4.0.0
joblib>=1.2.0
```

## 🎨 Tech Stack

**Backend:**
- Python 3.8+
- Flask (REST API)
- Pandas (Data manipulation)
- NumPy (Numerical computing)
- Scikit-learn (Machine Learning)
- Matplotlib & Seaborn (Visualizations)

**Frontend:**
- React 18
- Axios (HTTP client)
- CSS3 (Styling)
- Responsive design

## 📊 Sample Prediction

Input:
- Age: 17
- Gender: Female
- Daily Usage: 8 hours
- Sleep: 6 hours
- Academic Score: 65
- Purpose: Social Media

Output:
- Addiction Score: 7.2
- Risk Level: High
- Recommendations: Reduce usage, improve sleep, seek support

## 🤝 Contributing

This is an academic research project. Feel free to:
- Enhance the ML models
- Add more visualizations
- Improve the UI/UX
- Add new features

## 📝 License

This project is for educational purposes.

## 👥 Author

Created as part of Teen Phone Addiction and Lifestyle Survey Analysis research project.

## 🙏 Acknowledgments

- Dataset: Mock data generated for demonstration
- ML Libraries: Scikit-learn, Pandas, NumPy
- Visualization: Matplotlib, Seaborn
- Frontend: React, Axios

## 📧 Support

For issues or questions:
1. Check the Troubleshooting section
2. Ensure all dependencies are installed
3. Verify both backend and frontend are running
4. Check console logs for error messages

---

**Note**: This project uses mock data for demonstration purposes. For production use, replace with real survey data and retrain models accordingly.

## 🚀 Quick Start Commands

```bash
# Terminal 1: Backend
python ml_analysis.py
python app.py

# Terminal 2: Frontend
cd frontend
npm install
npm start
```

**Access the application at: http://localhost:3000**

---

Made with ❤️ for understanding and addressing teen phone addiction
