# Stock Prediction Web Application

A full-stack web application for predicting stock prices using machine learning. Built with React, FastAPI, and scikit-learn.

![Tech Stack](https://img.shields.io/badge/React-18.3-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-0.115-green)
![Python](https://img.shields.io/badge/Python-3.9+-yellow)

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [How It Works](#how-it-works)
- [Screenshots](#screenshots)
- [Troubleshooting](#troubleshooting)
- [Disclaimer](#disclaimer)

## ✨ Features

- **Real-time Stock Data**: Fetches historical stock data from Yahoo Finance
- **AI-Powered Predictions**: Uses Linear Regression to predict future prices
- **Interactive Charts**: Visualize historical and predicted prices with Recharts
- **Model Metrics**: View MAE, RMSE, and confidence scores
- **Modern UI**: Dark-themed dashboard with glassmorphism effects
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Multiple Prediction Periods**: Choose 1 day, 7 days, or 30 days ahead
- **REST API**: Well-documented FastAPI backend

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **Recharts** - Interactive charts
- **Axios** - HTTP client
- **Lucide React** - Icon library

### Backend
- **FastAPI** - Modern Python web framework
- **scikit-learn** - Machine learning
- **pandas** - Data manipulation
- **numpy** - Numerical computing
- **yfinance** - Stock data API
- **Uvicorn** - ASGI server

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **Python** (3.9 or higher) - [Download](https://www.python.org/)
- **npm** or **yarn** - Comes with Node.js
- **pip** - Comes with Python

Verify installations:

```bash
node --version
python --version
npm --version
```

## 🚀 Installation

### 1. Clone or Download the Project

```bash
cd "D:/stock model/stock-prediction-app"
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create a virtual environment (recommended)
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install Python dependencies
pip install -r requirements.txt
```

### 3. Frontend Setup

Open a **new terminal window** and run:

```bash
# Navigate to frontend directory
cd "D:/stock model/stock-prediction-app/frontend"

# Install Node.js dependencies
npm install
```

## 🎯 Running the Application

You need to run both the backend and frontend servers simultaneously.

### Step 1: Start the Backend Server

In your first terminal (with virtual environment activated):

```bash
cd "D:/stock model/stock-prediction-app/backend"

# Activate virtual environment if not already active
# Windows:
venv\Scripts\activate

# Start FastAPI server
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

You should see:
```
INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
INFO:     Started reloader process
INFO:     Started server process
INFO:     Waiting for application startup.
INFO:     Application startup complete.
```

**Backend is now running at:** http://localhost:8000

### Step 2: Start the Frontend Server

In your second terminal:

```bash
cd "D:/stock model/stock-prediction-app/frontend"

# Start Vite development server
npm run dev
```

You should see:
```
  VITE v5.3.3  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

**Frontend is now running at:** http://localhost:5173

### Step 3: Access the Application

Open your web browser and navigate to:
```
http://localhost:5173
```

## 📖 API Documentation

Once the backend is running, you can access the interactive API documentation:

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

### API Endpoints

#### 1. Health Check
```http
GET /api/health
```
Check if the API is running.

**Response:**
```json
{
  "status": "healthy",
  "timestamp": "2026-07-31T15:52:22.440Z",
  "version": "1.0.0"
}
```

#### 2. Get Stock Info
```http
GET /api/stock/{ticker}
```
Fetch basic stock information.

**Parameters:**
- `ticker` (path): Stock symbol (e.g., AAPL, TSLA)

**Response:**
```json
{
  "ticker": "AAPL",
  "current_price": 195.32,
  "data_available": true,
  "historical_data": [...]
}
```

#### 3. Predict Stock Price
```http
POST /api/predict
```
Generate price prediction.

**Request Body:**
```json
{
  "ticker": "AAPL",
  "days": 7
}
```

**Response:**
```json
{
  "ticker": "AAPL",
  "current_price": 195.32,
  "predicted_price": 198.45,
  "prediction_change": 3.13,
  "prediction_change_percent": 1.60,
  "prediction_date": "2026-08-07",
  "historical_data": [...],
  "predicted_data": [...],
  "metrics": {
    "mae": 2.45,
    "rmse": 3.21,
    "train_size": 584,
    "test_size": 146,
    "confidence_score": 87.3
  }
}
```

## 📁 Project Structure

```
stock-prediction-app/
│
├── backend/                          # FastAPI backend
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py                  # FastAPI app entry point
│   │   ├── models/
│   │   │   ├── __init__.py
│   │   │   └── stock_model.py       # ML model logic
│   │   ├── routes/
│   │   │   ├── __init__.py
│   │   │   └── stock_routes.py      # API endpoints
│   │   └── schemas/
│   │       ├── __init__.py
│   │       └── stock_schemas.py     # Pydantic models
│   ├── requirements.txt             # Python dependencies
│   └── .env.example                 # Environment variables
│
├── frontend/                        # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.jsx        # Main dashboard
│   │   │   ├── StockInput.jsx       # Ticker input
│   │   │   ├── PredictionForm.jsx   # Prediction form
│   │   │   ├── PriceCard.jsx        # Price display
│   │   │   ├── MetricsCard.jsx      # Model metrics
│   │   │   └── StockChart.jsx       # Price chart
│   │   ├── services/
│   │   │   └── api.js               # API client
│   │   ├── App.jsx                  # Root component
│   │   ├── main.jsx                 # Entry point
│   │   └── index.css                # Global styles
│   ├── index.html
│   ├── package.json                 # Node dependencies
│   ├── vite.config.js               # Vite config
│   ├── tailwind.config.js           # Tailwind config
│   └── postcss.config.js            # PostCSS config
│
├── PROJECT_STRUCTURE.md             # Project overview
└── README.md                        # This file
```

## 🧠 How It Works

### Machine Learning Model

1. **Data Collection**: Historical stock data is fetched from Yahoo Finance using `yfinance`
2. **Feature Engineering**: Creates lagged features (previous 5 days of closing prices)
3. **Model Training**: Trains a Linear Regression model on 80% of data
4. **Prediction**: Predicts future prices iteratively for the specified period
5. **Evaluation**: Calculates MAE, RMSE, and confidence scores on test data

### Frontend Workflow

1. User enters a stock ticker (e.g., AAPL, TSLA, MSFT)
2. User selects prediction period (1, 7, or 30 days)
3. Frontend sends POST request to `/api/predict`
4. Backend trains model and returns predictions
5. Frontend displays results with interactive charts

## 🎨 UI Features

- **Glassmorphism Design**: Modern frosted glass effect
- **Dark Theme**: Easy on the eyes for extended use
- **Responsive Layout**: Adapts to all screen sizes
- **Animated Elements**: Smooth transitions and loading states
- **Interactive Charts**: Hover to see exact values
- **Color-Coded Metrics**: Green for positive, red for negative changes

## 🔧 Troubleshooting

### Backend Issues

**Problem**: `ModuleNotFoundError: No module named 'fastapi'`
```bash
# Solution: Install dependencies
pip install -r requirements.txt
```

**Problem**: Port 8000 already in use
```bash
# Solution: Use a different port
python -m uvicorn app.main:app --reload --port 8001
# Update API_BASE_URL in frontend/src/services/api.js
```

**Problem**: `yfinance` not downloading data
```bash
# Solution: Update yfinance
pip install --upgrade yfinance
```

### Frontend Issues

**Problem**: `npm install` fails
```bash
# Solution: Clear cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

**Problem**: Port 5173 already in use
```bash
# Solution: Use a different port
npm run dev -- --port 3000
```

**Problem**: CORS errors in browser console
```bash
# Solution: Ensure backend CORS settings include frontend URL
# Check app/main.py line 27-32
```

### Common Issues

**Problem**: No data for ticker symbol
- **Solution**: Verify the ticker symbol is correct (e.g., use `RELIANCE.NS` for NSE stocks)

**Problem**: Predictions seem inaccurate
- **Solution**: This is expected - Linear Regression is a simple model for educational purposes. Real-world predictions require more sophisticated models.

## ⚠️ Disclaimer

**IMPORTANT**: This application is for **educational purposes only**.

- Stock price predictions are generated by a simple Linear Regression model
- Past performance does not guarantee future results
- Many factors influence stock prices that this model doesn't consider
- **Do NOT use these predictions for actual trading or investment decisions**
- Always consult with a qualified financial advisor before investing

## 🧪 Testing the API with cURL

Test the backend independently:

```bash
# Health check
curl http://localhost:8000/api/health

# Get stock info
curl http://localhost:8000/api/stock/AAPL

# Predict stock price
curl -X POST http://localhost:8000/api/predict \
  -H "Content-Type: application/json" \
  -d '{"ticker": "AAPL", "days": 7}'
```

## 📚 Learning Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://react.dev/)
- [scikit-learn Documentation](https://scikit-learn.org/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Recharts Documentation](https://recharts.org/)

## 🤝 Contributing

This is a beginner-friendly educational project. Feel free to:
- Add new features (e.g., more ML models, additional indicators)
- Improve the UI/UX
- Add unit tests
- Enhance error handling
- Add more comprehensive documentation

## 📄 License

This project is open source and available for educational purposes.

## 🎓 Next Steps to Improve

1. **Better Models**: Try Random Forest, LSTM, or Prophet
2. **More Features**: Add trading volume, moving averages, RSI, MACD
3. **Backtesting**: Implement historical accuracy testing
4. **User Accounts**: Add authentication and save predictions
5. **Real-time Updates**: Add WebSocket for live price updates
6. **Technical Indicators**: Display additional analysis metrics
7. **Multiple Stocks**: Compare predictions across stocks
8. **News Sentiment**: Integrate news sentiment analysis

---

**Built with ❤️ for learning | Powered by AI and Open Source**

Last Updated: July 31, 2026
