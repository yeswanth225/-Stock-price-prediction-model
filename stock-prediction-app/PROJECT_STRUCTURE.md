# Stock Prediction App - Project Structure

```
stock-prediction-app/
│
├── frontend/                          # React + Vite frontend
│   ├── public/                        # Static assets
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.jsx          # Main dashboard component
│   │   │   ├── StockInput.jsx         # Stock ticker input field
│   │   │   ├── PredictionForm.jsx     # Form for prediction settings
│   │   │   ├── PriceCard.jsx          # Display current/predicted price
│   │   │   ├── MetricsCard.jsx        # Display model metrics
│   │   │   └── StockChart.jsx         # Interactive price chart
│   │   ├── services/
│   │   │   └── api.js                 # API service for backend calls
│   │   ├── App.jsx                    # Root component
│   │   ├── main.jsx                   # Entry point
│   │   └── index.css                  # Global styles with Tailwind
│   ├── index.html                     # HTML template
│   ├── package.json                   # Frontend dependencies
│   ├── vite.config.js                 # Vite configuration
│   ├── tailwind.config.js             # Tailwind CSS configuration
│   └── postcss.config.js              # PostCSS configuration
│
├── backend/                           # FastAPI backend
│   ├── app/
│   │   ├── __init__.py                # Package initializer
│   │   ├── main.py                    # FastAPI app entry point
│   │   ├── models/
│   │   │   ├── __init__.py
│   │   │   └── stock_model.py         # ML model logic
│   │   ├── routes/
│   │   │   ├── __init__.py
│   │   │   └── stock_routes.py        # API endpoints
│   │   └── schemas/
│   │       ├── __init__.py
│   │       └── stock_schemas.py       # Pydantic models
│   ├── requirements.txt               # Python dependencies
│   └── .env.example                   # Environment variables template
│
└── README.md                          # Setup and installation guide
```

## Key Technologies

### Frontend
- **React 18**: Modern UI library
- **Vite**: Lightning-fast build tool
- **Tailwind CSS**: Utility-first styling
- **Recharts**: Interactive charts
- **Axios**: HTTP client

### Backend
- **FastAPI**: Modern Python web framework
- **yfinance**: Real-time stock data
- **scikit-learn**: Machine learning
- **pandas**: Data manipulation
- **numpy**: Numerical computing

## API Endpoints

1. `GET /stock/{ticker}` - Fetch historical stock data
2. `POST /predict` - Generate price prediction
3. `GET /health` - Health check endpoint
