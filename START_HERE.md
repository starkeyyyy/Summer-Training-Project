# 🚀 Quick Start Guide

## First Time Setup

### Step 1: Install Python Dependencies
```powershell
pip install pandas numpy matplotlib seaborn scikit-learn flask flask-cors joblib
```

### Step 2: Install Frontend Dependencies
```powershell
cd frontend
npm install
cd ..
```

### Step 3: Generate Data and Train Models
```powershell
python ml_analysis.py
```
Wait for completion (you'll see charts and confirmation messages)

---

## Running the Application

### Option 1: Manual Start (Recommended for first-time users)

**Terminal 1 - Backend:**
```powershell
python app.py
```
Keep this terminal open. You should see: "Starting Flask API server..."

**Terminal 2 - Frontend:**
Open a new terminal window:
```powershell
cd frontend
npm start
```

Your browser will automatically open to http://localhost:3000

---

### Option 2: Quick Start Script

For Windows PowerShell, you can run both in sequence:

```powershell
# Start backend in background
Start-Process powershell -ArgumentList "-NoExit", "-Command", "python app.py"

# Wait 5 seconds for backend to start
Start-Sleep -Seconds 5

# Start frontend
cd frontend; npm start
```

---

## What You Should See

### Backend (Terminal 1)
```
Starting Flask API server...
✓ Loaded survey data
✓ Loaded model results
✓ Loaded best model
 * Running on http://127.0.0.1:5000
```

### Frontend (Browser at http://localhost:3000)
- Beautiful gradient header
- Four navigation tabs (Dashboard, Predict Addiction, Model Comparison, Statistics)
- Interactive forms and visualizations
- Real-time predictions

---

## Testing the Application

1. **Dashboard Tab**: View overview and statistics
2. **Predict Addiction Tab**: 
   - Enter sample data (e.g., Age: 17, Daily Usage: 8 hours)
   - Click "Predict Addiction Score"
   - See real-time results and recommendations
3. **Model Comparison Tab**: Compare ML model performances
4. **Statistics Tab**: Explore detailed statistical analysis

---

## Stopping the Application

- Frontend: Press `Ctrl + C` in the terminal running npm start
- Backend: Press `Ctrl + C` in the terminal running app.py

---

## Troubleshooting

**Issue**: "Module not found" error
**Fix**: Run `pip install [module-name]`

**Issue**: Backend not responding
**Fix**: Make sure you ran `python ml_analysis.py` first to generate data files

**Issue**: Port already in use
**Fix**: 
- Backend: Edit app.py and change port from 5000 to 5001
- Frontend: Kill the process using that port

**Issue**: Cannot connect to backend
**Fix**: Ensure Flask is running on http://localhost:5000

---

## Need Help?

Check the full README.md for detailed documentation, troubleshooting, and advanced features.

---

**🎉 Enjoy exploring teen phone addiction analysis with ML!**
