@echo off
echo ========================================
echo Teen Phone Addiction Analysis
echo Starting Application...
echo ========================================
echo.

echo [1/3] Checking if data exists...
if not exist "survey_data.csv" (
    echo Data not found. Generating dataset and training models...
    python ml_analysis.py
    if errorlevel 1 (
        echo ERROR: Failed to generate data. Please check Python installation.
        pause
        exit /b 1
    )
    echo.
) else (
    echo Data files found!
    echo.
)

echo [2/3] Starting Flask Backend...
start "Flask Backend" cmd /k "python app.py"
timeout /t 5 /nobreak >nul
echo Backend started on http://localhost:5000
echo.

echo [3/3] Starting React Frontend...
cd frontend
start "React Frontend" cmd /k "npm start"
echo Frontend will open in your browser at http://localhost:3000
echo.

echo ========================================
echo Application Started Successfully!
echo ========================================
echo.
echo Two terminal windows have been opened:
echo   1. Flask Backend (port 5000)
echo   2. React Frontend (port 3000)
echo.
echo To stop: Close both terminal windows or press Ctrl+C in each
echo.
pause
