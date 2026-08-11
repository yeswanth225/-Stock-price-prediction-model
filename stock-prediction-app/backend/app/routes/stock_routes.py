"""
API routes for stock prediction endpoints.

Defines all the REST API endpoints that the frontend will call.
"""

from fastapi import APIRouter, HTTPException, status
from app.schemas import (
    PredictionRequest,
    PredictionResponse,
    StockInfoResponse,
    StockDataPoint
)
from app.models import predict_stock_price, StockPredictor
from typing import List

# Create API router
router = APIRouter(
    prefix="/api",
    tags=["stock"]
)


@router.get("/stock/{ticker}", response_model=StockInfoResponse)
async def get_stock_info(ticker: str):
    """
    Get current stock information and recent historical data.

    Args:
        ticker: Stock symbol (e.g., 'AAPL', 'TSLA', 'MSFT')

    Returns:
        StockInfoResponse with current price and historical data

    Raises:
        HTTPException: If stock data cannot be fetched
    """
    try:
        # Validate ticker
        ticker = ticker.upper().strip()
        if not ticker:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Ticker symbol is required"
            )

        # Initialize predictor and fetch data
        predictor = StockPredictor()
        stock_data = predictor.fetch_stock_data(ticker, days=90)

        # Check if data was retrieved
        if stock_data is None or stock_data.empty:
            return StockInfoResponse(
                ticker=ticker,
                data_available=False,
                message=f"Unable to fetch data for ticker: {ticker}. Please verify the symbol is correct."
            )

        # Get current price
        current_price = float(stock_data['Close'].iloc[-1])

        # Get historical data
        historical_data: List[StockDataPoint] = []
        for date, price in stock_data['Close'].items():
            historical_data.append(StockDataPoint(
                date=date.strftime('%Y-%m-%d'),
                price=float(price),
                is_predicted=False
            ))

        return StockInfoResponse(
            ticker=ticker,
            current_price=current_price,
            historical_data=historical_data,
            data_available=True,
            message="Data fetched successfully"
        )

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error fetching stock data: {str(e)}"
        )


@router.post("/predict", response_model=PredictionResponse)
async def predict_stock(request: PredictionRequest):
    """
    Predict future stock price.

    This endpoint:
    1. Fetches historical stock data
    2. Trains a Linear Regression model
    3. Predicts future prices
    4. Returns predictions with model metrics

    Args:
        request: PredictionRequest with ticker and prediction days

    Returns:
        PredictionResponse with predictions and metrics

    Raises:
        HTTPException: If prediction fails
    """
    try:
        # Validate input
        ticker = request.ticker.upper().strip()
        days = request.days

        if not ticker:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Ticker symbol is required"
            )

        if days < 1 or days > 30:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Prediction days must be between 1 and 30"
            )

        # Run prediction
        print(f"Processing prediction request for {ticker}, {days} days ahead")
        result = predict_stock_price(ticker, days)

        # Check if prediction was successful
        if result is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Unable to generate predictions for {ticker}. The ticker may be invalid or insufficient data is available."
            )

        # Convert to response model
        response = PredictionResponse(**result)
        return response

    except HTTPException:
        raise
    except Exception as e:
        print(f"Prediction error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error generating prediction: {str(e)}"
        )


@router.get("/health")
async def health_check():
    """
    Health check endpoint to verify API is running.

    Returns:
        Dictionary with status and timestamp
    """
    from datetime import datetime

    return {
        "status": "healthy",
        "timestamp": datetime.now().isoformat(),
        "version": "1.0.0",
        "message": "Stock Prediction API is running"
    }
