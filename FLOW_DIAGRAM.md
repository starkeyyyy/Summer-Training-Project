# 🔄 Application Flow Diagram

## Complete Workflow Visualization

### 1️⃣ Initial Setup Flow
```
┌─────────────────────────────────────────────────────────────┐
│                    FIRST TIME SETUP                          │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
            ┌─────────────────────────┐
            │   Run setup.bat         │
            │   (or manual install)   │
            └───────────┬─────────────┘
                        │
            ┌───────────┴────────────┐
            │                        │
            ▼                        ▼
  ┌─────────────────┐      ┌──────────────────┐
  │ Install Python  │      │  Install Node.js │
  │  Dependencies   │      │   Dependencies   │
  │  (pip install)  │      │  (npm install)   │
  └─────────┬───────┘      └────────┬─────────┘
            │                       │
            └───────────┬───────────┘
                        │
                        ▼
            ┌─────────────────────────┐
            │   Setup Complete!       │
            │   Ready to run app      │
            └─────────────────────────┘
```

---

### 2️⃣ Data Generation & Model Training Flow
```
┌─────────────────────────────────────────────────────────────┐
│                 python ml_analysis.py                        │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
            ┌─────────────────────────┐
            │  Generate Mock Dataset  │
            │  (500 survey responses) │
            └───────────┬─────────────┘
                        │
                        ▼
            ┌─────────────────────────┐
            │  Data Preprocessing     │
            │  • One-Hot Encoding     │
            │  • Feature Engineering  │
            └───────────┬─────────────┘
                        │
                        ▼
            ┌─────────────────────────┐
            │  Exploratory Analysis   │
            │  • Create Pie Chart     │
            │  • Generate Heatmap     │
            └───────────┬─────────────┘
                        │
                        ▼
            ┌─────────────────────────┐
            │  Train/Test Split       │
            │  (80% train, 20% test)  │
            └───────────┬─────────────┘
                        │
            ┌───────────┴────────────┐
            │   Train 4 ML Models    │
            └───────────┬────────────┘
                        │
        ┌───────┬───────┼───────┬───────┐
        │       │       │       │       │
        ▼       ▼       ▼       ▼       │
   ┌────────┐ ┌────┐ ┌────┐ ┌─────┐   │
   │Linear  │ │ DT │ │ RF │ │ KNN │   │
   │Regress.│ │    │ │    │ │     │   │
   └───┬────┘ └──┬─┘ └──┬─┘ └──┬──┘   │
       │         │      │      │       │
       └────┬────┴──┬───┴───┬──┘       │
            │       │       │          │
            ▼       ▼       ▼          │
      ┌──────────────────────────┐    │
      │  Calculate Metrics       │    │
      │  • MAE                   │    │
      │  • RMSE                  │    │
      │  • R² Score              │    │
      └────────────┬─────────────┘    │
                   │                   │
                   ▼                   │
      ┌──────────────────────────┐    │
      │  Select Best Model       │    │
      │  (Highest R²)            │    │
      └────────────┬─────────────┘    │
                   │                   │
                   ▼                   │
      ┌──────────────────────────┐    │
      │  Save Files:             │    │
      │  • survey_data.csv       │    │
      │  • model_results.csv     │    │
      │  • best_model.pkl        │    │
      │  • chart images          │    │
      └────────────┬─────────────┘    │
                   │                   │
                   ▼                   │
      ┌──────────────────────────┐    │
      │   ✅ Ready for API!      │────┘
      └──────────────────────────┘
```

---

### 3️⃣ Application Runtime Flow
```
┌─────────────────────────────────────────────────────────────┐
│                     start.bat (or manual)                    │
└─────────────────────────────────────────────────────────────┘
                          │
            ┌─────────────┴─────────────┐
            │                           │
            ▼                           ▼
  ┌──────────────────┐        ┌──────────────────┐
  │  Start Backend   │        │  Start Frontend  │
  │  python app.py   │        │   npm start      │
  │  Port: 5000      │        │   Port: 3000     │
  └─────────┬────────┘        └────────┬─────────┘
            │                          │
            ▼                          │
  ┌──────────────────┐                │
  │ Load Resources:  │                │
  │ • survey_data    │                │
  │ • model_results  │                │
  │ • best_model.pkl │                │
  └─────────┬────────┘                │
            │                          │
            ▼                          │
  ┌──────────────────┐                │
  │  Flask REST API  │                │
  │   Ready! ✅      │                │
  └─────────┬────────┘                │
            │                          │
            │    ◄─────────────────────┘
            │    HTTP Requests
            │    (Axios)
            │
            ▼
  ┌──────────────────────────────────┐
  │     User Interacts with UI       │
  └──────────────────────────────────┘
```

---

### 4️⃣ User Interaction Flow
```
┌─────────────────────────────────────────────────────────────┐
│            User Opens http://localhost:3000                  │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
            ┌─────────────────────────┐
            │   React App Loads       │
            └───────────┬─────────────┘
                        │
            ┌───────────┴────────────┐
            │  Fetch Initial Data    │
            │  from API              │
            └───────────┬────────────┘
                        │
            ┌───────────┴────────────┐
            │   Display Dashboard    │
            └───────────┬────────────┘
                        │
         ┌──────────────┼──────────────┐
         │              │              │
         ▼              ▼              ▼
    ┌────────┐    ┌─────────┐    ┌────────┐
    │Dashboard│    │ Predict │    │ Models │
    └────┬───┘    └────┬────┘    └───┬────┘
         │             │              │
         ▼             ▼              ▼
    [View Stats]  [Input Data]  [View Comparison]
         │             │              │
         │             ▼              │
         │    ┌──────────────────┐   │
         │    │ Submit Form      │   │
         │    └────────┬─────────┘   │
         │             │              │
         │             ▼              │
         │    ┌──────────────────┐   │
         │    │ POST /api/predict│   │
         │    └────────┬─────────┘   │
         │             │              │
         │             ▼              │
         │    ┌──────────────────┐   │
         │    │ Flask Processes  │   │
         │    │ • Encode input   │   │
         │    │ • Run ML model   │   │
         │    │ • Calculate risk │   │
         │    └────────┬─────────┘   │
         │             │              │
         │             ▼              │
         │    ┌──────────────────┐   │
         │    │ Return Result    │   │
         │    │ • Score          │   │
         │    │ • Risk level     │   │
         │    │ • Recommendations│   │
         │    └────────┬─────────┘   │
         │             │              │
         │             ▼              │
         │    ┌──────────────────┐   │
         │    │ Display Results  │   │
         │    └──────────────────┘   │
         │                            │
         └────────────┬───────────────┘
                      │
                      ▼
         ┌────────────────────────┐
         │  User Views Results    │
         │  & Takes Action        │
         └────────────────────────┘
```

---

### 5️⃣ API Request/Response Flow
```
┌─────────────────────────────────────────────────────────────┐
│                    React Component                           │
└─────────────────────────────────────────────────────────────┘
                          │
                          │ axios.post('/api/predict', data)
                          ▼
┌─────────────────────────────────────────────────────────────┐
│                  Flask REST API                              │
└─────────────────────────────────────────────────────────────┘
                          │
           ┌──────────────┴──────────────┐
           │  Validate Input              │
           │  • Check required fields     │
           │  • Validate data types       │
           └──────────────┬──────────────┘
                          │
                          ▼
           ┌──────────────────────────────┐
           │  Preprocess Input            │
           │  • One-hot encode gender     │
           │  • One-hot encode purpose    │
           │  • Create feature vector     │
           └──────────────┬───────────────┘
                          │
                          ▼
           ┌──────────────────────────────┐
           │  Load ML Model               │
           │  (best_model.pkl)            │
           └──────────────┬───────────────┘
                          │
                          ▼
           ┌──────────────────────────────┐
           │  Make Prediction             │
           │  model.predict(features)     │
           └──────────────┬───────────────┘
                          │
                          ▼
           ┌──────────────────────────────┐
           │  Calculate Risk Level        │
           │  • < 4: Low                  │
           │  • 4-7: Medium               │
           │  • > 7: High                 │
           └──────────────┬───────────────┘
                          │
                          ▼
           ┌──────────────────────────────┐
           │  Generate Recommendations    │
           │  • Usage tips                │
           │  • Sleep advice              │
           │  • Academic guidance         │
           └──────────────┬───────────────┘
                          │
                          ▼
           ┌──────────────────────────────┐
           │  Return JSON Response        │
           │  {                           │
           │    addiction_score,          │
           │    risk_level,               │
           │    risk_color,               │
           │    recommendations           │
           │  }                           │
           └──────────────┬───────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│              React Component Updates UI                      │
└─────────────────────────────────────────────────────────────┘
```

---

### 6️⃣ Data Flow Architecture
```
┌───────────────────────────────────────────────────────────────┐
│                      DATA LAYER                               │
├───────────────────────────────────────────────────────────────┤
│                                                                │
│  survey_data.csv        model_results.csv      best_model.pkl │
│  ┌─────────────┐        ┌──────────────┐      ┌────────────┐ │
│  │ 500 rows    │        │ 4 models     │      │ Trained ML │ │
│  │ 7 features  │        │ 3 metrics    │      │ Model      │ │
│  └──────┬──────┘        └──────┬───────┘      └─────┬──────┘ │
│         │                      │                     │        │
└─────────┼──────────────────────┼─────────────────────┼────────┘
          │                      │                     │
          ▼                      ▼                     ▼
┌───────────────────────────────────────────────────────────────┐
│                    APPLICATION LAYER                          │
├───────────────────────────────────────────────────────────────┤
│                      Flask API (app.py)                       │
│                                                                │
│  /api/data/survey     /api/data/results    /api/predict      │
│  └─► Statistics       └─► Model Metrics    └─► Predictions   │
│                                                                │
│  /api/charts/pie      /api/charts/comparison                 │
│  └─► Visualizations   └─► Model Charts                       │
│                                                                │
└───────────────────────────────┬───────────────────────────────┘
                                │
                                │ HTTP/REST
                                │
                                ▼
┌───────────────────────────────────────────────────────────────┐
│                  PRESENTATION LAYER                           │
├───────────────────────────────────────────────────────────────┤
│                   React Frontend (src/)                       │
│                                                                │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐     │
│  │Dashboard │  │ Predict  │  │  Models  │  │Statistics│     │
│  │          │  │          │  │          │  │          │     │
│  │ • Stats  │  │ • Form   │  │ • Charts │  │ • Details│     │
│  │ • Charts │  │ • Results│  │ • Table  │  │ • Metrics│     │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘     │
│                                                                │
└───────────────────────────────┬───────────────────────────────┘
                                │
                                ▼
                        ┌───────────────┐
                        │     USER      │
                        │   (Browser)   │
                        └───────────────┘
```

---

### 7️⃣ Error Handling Flow
```
                    ┌─────────────┐
                    │   Request   │
                    └──────┬──────┘
                           │
                           ▼
                ┌──────────────────────┐
                │  Try to Process      │
                └──────────┬───────────┘
                           │
             ┌─────────────┴─────────────┐
             │                           │
        Success?                    Error?
             │                           │
             ▼                           ▼
    ┌─────────────────┐      ┌─────────────────────┐
    │ Return Result   │      │ Catch Exception     │
    │ Status: 200     │      │ Status: 400/500     │
    └─────────────────┘      └──────────┬──────────┘
                                        │
                                        ▼
                             ┌─────────────────────┐
                             │ Return Error JSON   │
                             │ { error: "message" }│
                             └──────────┬──────────┘
                                        │
                                        ▼
                             ┌─────────────────────┐
                             │ Frontend Displays   │
                             │ Error Message       │
                             └─────────────────────┘
```

---

## 🎯 Key Takeaways

1. **Setup**: One-time installation of dependencies
2. **Data Gen**: Create dataset and train models first
3. **Backend**: Start Flask API before frontend
4. **Frontend**: React communicates via REST API
5. **Prediction**: Real-time ML inference on user input

---

**💡 Tip**: Follow the flow diagrams when troubleshooting issues!
