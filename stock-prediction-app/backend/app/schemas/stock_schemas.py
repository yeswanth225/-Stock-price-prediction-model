"""
Pydantic schemas for request/response validation.
These models define the structure of data exchanged between frontend and backend.
"""

from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime


class PredictionRequest(BaseModel):
    """
    Request model for stock price prediction.

    Attributes:
        ticker: Stock symbol (e.g., 'AAPL', 'TSLA', 'RELIANCE.NS')
        days: Number of days to predict into the future (1, 7, or 30)
    """
    ticker: str = Field(..., description="Stock ticker symbol", min_length=1, max_length=10)
    days: int = Field(..., description="Prediction period in days", ge=1, le=30)


class StockDataPoint(BaseModel):
    """
    Single stock price data point.

    Attributes:
        date: Trading date
        price: Closing price
        is_predicted: Whether this is a predicted value or actual historical data
    """
    date: str
    price: float
    is_predicted: bool = False


class ModelMetrics(BaseModel):
    """
    Machine learning model performance metrics.

    Attributes:
        mae: Mean Absolute Error - average prediction error in dollars
        rmse: Root Mean Squared Error - measures prediction accuracy
        train_size: Number of samples used for training
        test_size: Number of samples used for testing
        confidence_score: Model confidence percentage (0-100)
    """
    mae: float = Field(..., description="Mean Absolute Error")
    rmse: float = Field(..., description="Root Mean Squared Error")
    train_size: int = Field(..., description="Training set size")
    test_size: int = Field(..., description="Testing set size")
    confidence_score: float = Field(..., description="Model confidence (0-100)", ge=0, le=100)


class PredictionResponse(BaseModel):
    """
    Complete response for a prediction request.

    Attributes:
        ticker: Stock symbol
        current_price: Most recent closing price
        predicted_price: Predicted future price
        prediction_change: Predicted change in dollars
        prediction_change_percent: Predicted change as percentage
        prediction_date: Date of the prediction
        historical_data: List of historical price points
        predicted_data: List of future predicted points
        metrics: Model performance metrics
    """
    ticker: str
    current_price: float
    predicted_price: float
    prediction_change: float
    prediction_change_percent: float
    prediction_date: str
    historical_data: List[StockDataPoint]
    predicted_data: List[StockDataPoint]
    metrics: ModelMetrics


class StockInfoResponse(BaseModel):
    """
    Response model for stock information endpoint.

    Attributes:
        ticker: Stock symbol
        current_price: Latest closing price
        historical_data: Historical price data points
        data_available: Whether data was successfully fetched
        message: Optional message (e.g., error description)
    """
    ticker: str
    current_price: Optional[float] = None
    historical_data: List[StockDataPoint] = []
    data_available: bool
    message: Optional[str] = None


class HealthResponse(BaseModel):
    """
    Health check response.

    Attributes:
        status: Service status ('healthy' or 'unhealthy')
        timestamp: Current server timestamp
        version: API version
    """
    status: str
    timestamp: datetime
    version: str = "1.0.0"
