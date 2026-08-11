"""
FastAPI Main Application Entry Point.

This file:
- Creates the FastAPI application instance
- Configures CORS middleware for frontend communication
- Registers API routes
- Runs the development server
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import router
import uvicorn

# Create FastAPI application instance
app = FastAPI(
    title="Stock Prediction API",
    description="REST API for stock price prediction using machine learning",
    version="1.0.0",
    docs_url="/docs",  # Swagger UI documentation
    redoc_url="/redoc"  # ReDoc documentation
)

# Configure CORS (Cross-Origin Resource Sharing)
# This allows the React frontend to communicate with the FastAPI backend
# even though they run on different ports (frontend: 5173, backend: 8000)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",  # Vite development server
        "http://127.0.0.1:5173",
        "http://localhost:3000",  # Alternative React port
        "http://127.0.0.1:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],  # Allow all HTTP methods (GET, POST, etc.)
    allow_headers=["*"],  # Allow all headers
)

# Register API routes
app.include_router(router)


@app.get("/")
async def root():
    """
    Root endpoint - provides basic API information.

    Returns:
        Dictionary with welcome message and available endpoints
    """
    return {
        "message": "Stock Prediction API",
        "version": "1.0.0",
        "docs": "/docs",
        "health": "/api/health",
        "endpoints": {
            "get_stock": "GET /api/stock/{ticker}",
            "predict": "POST /api/predict"
        }
    }


# Entry point for running the application
if __name__ == "__main__":
    """
    Run the FastAPI application using Uvicorn server.

    Configuration:
    - host: "0.0.0.0" allows access from any network interface
    - port: 8000 is the default backend port
    - reload: True enables auto-reload on code changes (development only)
    """
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,  # Auto-reload on file changes
        log_level="info"
    )
