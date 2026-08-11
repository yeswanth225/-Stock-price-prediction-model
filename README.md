# 📈 Stock Price Prediction Model - Complete Full-Stack Application

![Stock Prediction Dashboard](https://img.shields.io/badge/Status-Production%20Ready-green)
![Python](https://img.shields.io/badge/Python-3.9%2B-blue)
![React](https://img.shields.io/badge/React-18-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-0.115-green)
![License](https://img.shields.io/badge/License-MIT-blue)

A sophisticated full-stack stock price prediction application featuring machine learning algorithms, real-time data fetching, and modern dashboard UI with glassmorphism design.

## 🌟 Live Preview & Visualization

### Dashboard Overview
```
🖥️ Modern FinTech Dashboard
├── Stock Ticker Input (AAPL, TSLA, MSFT, etc.)
├── Prediction Period Selector (1 day, 1 week, 1 month)
├── Real-time Price Cards (Current & Predicted)
├── Interactive Price Chart (Historical + Predicted)
└── ML Performance Metrics (MAE, RMSE, Confidence)
```

### Application Architecture
```
┌─────────────────┐
│  User Interface │ (React + Vite Frontend)
└────────┬────────┘
         │ HTTP Requests
         ▼
┌─────────────────┐
│  FastAPI Backend│ (Python + FastAPI)
└────────┬────────┘
         │
    ┌────┴────┐
    ▼         ▼
┌────────┐ ┌────────┐
│yFinance│ │   ML   │
│  API   │ │ Model  │
└────────┘ └────────┘
```

## 🚀 Quick Start Guide

### **1. Clone & Setup**
```bash
git clone https://github.com/yeswanth225/-Stock-price-prediction-model.git
cd -Stock-price-prediction-model/stock-prediction-app
```

### **2. Backend Setup (Python FastAPI)**
```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate (Windows)
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start backend server
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```
✅ **Backend Running**: http://localhost:8000 | 📚 **API Docs**: http://localhost:8000/docs

### **3. Frontend Setup (React)**
```bash
cd ../frontend

# Install dependencies
npm install

# Start development server
npm run dev
```
✅ **Frontend Running**: http://localhost:5173

## 🏗️ Project Structure

```
📦 -Stock-price-prediction-model
├── 📂 stock-prediction-app/
│   ├── 📂 backend/                    # FastAPI Backend
│   │   ├── app/
│   │   │   ├── models/stock_model.py  # ML Model Logic
│   │   │   ├── routes/stock_routes.py # API Endpoints
│   │   │   ├── schemas/stock_schemas.py # Data Models
│   │   │   └── main.py               # FastAPI App
│   │   └── requirements.txt          # Python Dependencies
│   │
│   └── 📂 frontend/                   # React Frontend
│       ├── src/components/           # React Components
│       ├── src/services/api.js       # API Service
│       ├── tailwind.config.js        # Styling Configuration
│       └── vite.config.js            # Build Configuration
│
└── 📓 stock_price_prediction.ipynb   # Jupyter Notebook Tutorial
```

## 🎯 Key Features

### 🔍 **Real-time Stock Data**
- **Live Data Fetching**: Integrated with Yahoo Finance API (yfinance)
- **Multi-Period Support**: AAPL, TSLA, MSFT, GOOGL, RELIANCE.NS, etc.
- **Historical Analysis**: 2+ years of daily price data
- **Auto-Retry Logic**: Robust API error handling with retry mechanisms

### 🤖 **Machine Learning Engine**
**Model Features:**
- **Lagged Price Features**: 5-day historical price patterns
- **Linear Regression**: Simple yet powerful prediction algorithm
- **Train/Test Split**: 80/20 split for model validation
- **Performance Metrics**: MAE, RMSE, Confidence Scores

### 📊 **Data Flow Visualization**
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   User Input    │───▶│   Data Fetch    │───▶│ Feature Creation│
│   (Ticker)      │    │   (yFinance)    │    │   (5 Lag Days)  │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                                            │
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│  Visualization  │◀──│ Price Prediction │◀──│ Model Training  │
│   (Charts)      │    │   (Algorithm)   │    │   (Linear Reg)  │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### 🎨 **Modern Dashboard UI**
**Design Features:**
- **Glassmorphism Design**: Frosted glass effect with transparency
- **Dark Theme**: Charcoal black background with teal accents
- **Interactive Charts**: Recharts library for dynamic visualizations
- **Responsive Layout**: Works on desktop, tablet, and mobile
- **Loading States**: Smooth animations and progress indicators

### 📈 **Prediction Visualization**
```
Actual vs Predicted Chart Example:
───────────────────────────────────────────────────
Price ($)  │  Historical Data  │  Predicted Future
────────────┼───────────────────┼───────────────────
         │                   │
         │   ●●●●            │  ●●●●●● (Predicted)
         │  ●     ●          │
Current  │ ●       ●        │
$180     │●         ●       │
         │                   │
────────────┼───────────────────┼───────────────────
         Today               Future Days
```

## 🔧 Technical Implementation

### Backend API Endpoints
```python
# GET /api/stock/{ticker}          # Fetch stock info
# POST /api/predict                # Generate predictions
# GET /api/health                  # Health check
```

### ML Algorithm Flow
1. **Data Collection**: Fetch 2 years of historical prices
2. **Feature Engineering**: Create 5-day lagged price features
3. **Model Training**: Train Linear Regression on 80% of data
4. **Prediction Generation**: Forecast next 1, 7, or 30 days
5. **Performance Evaluation**: Calculate MAE, RMSE, Confidence

### Frontend Components
```javascript
// Main Components Architecture
├── Dashboard.jsx         # Main layout container
├── StockInput.jsx       # Ticker input field
├── PredictionForm.jsx   # Period selection
├── PriceCard.jsx       # Current/Predicted price display
├── MetricsCard.jsx     # Model performance metrics
└── StockChart.jsx      # Interactive price chart
```

## 📊 Performance Metrics Explained

### **Mean Absolute Error (MAE)**
```
Formula: MAE = (1/n) * Σ|Actual - Predicted|
Example: MAE = $2.50 means average prediction error is $2.50
```

### **Root Mean Square Error (RMSE)**
```
Formula: RMSE = √[(1/n) * Σ(Actual - Predicted)²]
Interpretation: Penalizes larger errors more heavily
```

### **Confidence Score**
```
Range: 0-100%
Calculation: Confidence = 100 * (1 - Normalized MAE)
Higher = Better model accuracy
```

## 🛠️ Setup Details

### **Backend Environment**
```env
API_HOST=0.0.0.0
API_PORT=8000
FRONTEND_URL=http://localhost:5173
DEFAULT_HISTORY_DAYS=730
MAX_HISTORY_DAYS=1825
N_LAG_DAYS=5
```

### **Frontend Configuration**
```javascript
const API_BASE_URL = 'http://localhost:8000/api';
const TIMEOUT = 30000; // 30 seconds for ML training
```

## 🧪 Testing & Validation

### **Sample Predictions**
```bash
# Test with Apple Stock
curl -X POST http://localhost:8000/api/predict \
  -H "Content-Type: application/json" \
  -d '{"ticker": "AAPL", "days": 7}'
```

### **Response Structure**
```json
{
  "ticker": "AAPL",
  "current_price": 185.32,
  "predicted_price": 187.45,
  "prediction_change": 2.13,
  "prediction_change_percent": 1.15,
  "metrics": {
    "mae": 2.45,
    "rmse": 3.12,
    "confidence_score": 85.3
  }
}
```

## 📱 User Interface Walkthrough

### **Step 1: Input Stock Ticker**
```
┌─────────────────────────────────────┐
│  📈 Enter Stock Ticker Symbol       │
│  ┌─────────────────────────────┐    │
│  │ AAPL                        │    │
│  └─────────────────────────────┘    │
│  Examples: AAPL, TSLA, MSFT, GOOGL  │
└─────────────────────────────────────┘
```

### **Step 2: Select Prediction Period**
```
┌─────────────────────────────────────┐
│  📅 Prediction Period                │
│  ┌─────────────────────────────┐    │
│  │ ▼ 1 Week                   │    │
│  └─────────────────────────────┘    │
│  Options: 1 Day, 1 Week, 1 Month    │
└─────────────────────────────────────┘
```

### **Step 3: View Results Dashboard**
```
┌─────────────────────────────────────────────────────┐
│  📊 Prediction Results                               │
│                                                      │
│  Current Price: $185.32  →  Predicted: $187.45 (+1.15%)│
│                                                      │
│  ┌────────────────────────────────────────────────┐ │
│  │  📈 Price Chart (Historical + Predicted)       │ │
│  │                                                │ │
│  │  ● Historical Data                             │ │
│  │  ●●●●●●●●●●●●●●●●●●●●●●●●●                     │ │
│  │  ● Predicted Future                            │ │
│  │  ○○○○○○○○○○○○○○○○○○○○○○○○○○○○○○○○○○○○○○○○○○○○○ │ │
│  └────────────────────────────────────────────────┘ │
│                                                      │
│  Model Metrics: MAE: $2.45 | RMSE: $3.12 | Confidence: 85% │
└─────────────────────────────────────────────────────┘
```

## 🔍 Troubleshooting Guide

### **Common Issues & Solutions**

#### **1. Backend API Connection Error**
```bash
# Check if backend is running
curl http://localhost:8000/api/health

# Solution: Start backend server
python -m uvicorn app.main:app --reload
```

#### **2. Stock Data Fetch Failure**
```bash
# Try alternative tickers
AAPL, TSLA, MSFT, GOOGL, AMZN

# Check yfinance version
pip show yfinance

# Solution: Update yfinance
pip install --upgrade yfinance
```

#### **3. Frontend Build Errors**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📚 Learning Resources

### **Machine Learning Concepts**
1. **Linear Regression**: Simple predictive modeling technique
2. **Feature Engineering**: Creating meaningful input variables
3. **Model Evaluation**: MAE, RMSE, Confidence metrics
4. **Time Series Prediction**: Forecasting future values

### **Full-Stack Development**
1. **FastAPI**: Modern Python web framework
2. **React**: Frontend UI library
3. **REST APIs**: Communication between frontend/backend
4. **Data Visualization**: Charting libraries and techniques

## 🚀 Deployment Options

### **Local Development**
```bash
# Run both services locally
npm run dev           # Frontend (http://localhost:5173)
python app/main.py    # Backend (http://localhost:8000)
```

### **Cloud Deployment**
- **Backend**: Python Anywhere, Heroku, Railway
- **Frontend**: Vercel, Netlify, GitHub Pages

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **yfinance**: For stock market data API
- **scikit-learn**: For machine learning algorithms
- **FastAPI**: For Python backend framework
- **React & Recharts**: For frontend UI and visualization
- **Tailwind CSS**: For modern styling framework

## 📞 Support

For questions, issues, or contributions:
1. Check the [GitHub Issues](https://github.com/yeswanth225/-Stock-price-prediction-model/issues)
2. Review the API documentation at `http://localhost:8000/docs`
3. Refer to the Jupyter notebook for ML concepts

---

**Built with ❤️ by Yeswanth** | **Last Updated**: August 2026 | **Version**: 1.0.0

⭐ **If you find this project helpful, please give it a star on GitHub!**
