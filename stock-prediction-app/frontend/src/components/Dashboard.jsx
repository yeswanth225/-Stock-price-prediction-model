/**
 * Dashboard Component
 *
 * Main dashboard component that orchestrates all other components.
 * Handles state management, API calls, and user interactions.
 */

import React, { useState } from 'react';
import { AlertCircle, Sparkles } from 'lucide-react';
import StockInput from './StockInput';
import PredictionForm from './PredictionForm';
import PriceCard from './PriceCard';
import MetricsCard from './MetricsCard';
import StockChart from './StockChart';
import { predictStockPrice } from '../services/api';

const Dashboard = () => {
  // State management
  const [ticker, setTicker] = useState('');
  const [predictionDays, setPredictionDays] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [predictionData, setPredictionData] = useState(null);

  /**
   * Handle prediction request
   * Validates input and calls the API
   */
  const handlePredict = async () => {
    // Validate ticker input
    if (!ticker.trim()) {
      setError('Please enter a stock ticker symbol');
      return;
    }

    // Clear previous error and data
    setError(null);
    setPredictionData(null);
    setLoading(true);

    try {
      // Call prediction API
      console.log(`Requesting prediction for ${ticker}, ${predictionDays} days`);
      const data = await predictStockPrice(ticker, predictionDays);

      // Update state with prediction results
      setPredictionData(data);
      console.log('Prediction successful:', data);
    } catch (err) {
      // Handle errors
      console.error('Prediction error:', err);
      setError(err.message || 'Failed to generate prediction. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle Enter key press in ticker input
   */
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !loading) {
      handlePredict();
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 py-8 px-4 sm:px-6 lg:px-8">
      {/* Container */}
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 fade-in-up">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="text-teal-400" size={32} />
            <h1 className="text-4xl sm:text-5xl font-bold gradient-text">
              Stock Price Predictor
            </h1>
          </div>
          <p className="text-gray-400 text-lg">
            AI-powered stock price predictions using machine learning
          </p>
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column - Input form */}
          <div className="lg:col-span-1 space-y-6">
            {/* Input card */}
            <div className="glass-card p-6 fade-in-up stagger-1" onKeyPress={handleKeyPress}>
              <h2 className="text-xl font-semibold text-white mb-6">
                Prediction Settings
              </h2>

              {/* Stock ticker input */}
              <div className="mb-6">
                <StockInput
                  value={ticker}
                  onChange={setTicker}
                  disabled={loading}
                />
              </div>

              {/* Prediction form */}
              <PredictionForm
                days={predictionDays}
                onChange={setPredictionDays}
                onSubmit={handlePredict}
                loading={loading}
                disabled={!ticker.trim()}
              />
            </div>

            {/* Model metrics card - shown after prediction */}
            {predictionData && (
              <div className="fade-in-up stagger-2">
                <MetricsCard metrics={predictionData.metrics} />
              </div>
            )}
          </div>

          {/* Right column - Results */}
          <div className="lg:col-span-2 space-y-6">
            {/* Error message */}
            {error && (
              <div className="glass-card p-4 border-l-4 border-red-500 fade-in-up">
                <div className="flex items-start gap-3">
                  <AlertCircle className="text-red-400 flex-shrink-0 mt-0.5" size={20} />
                  <div>
                    <h3 className="text-sm font-semibold text-red-400 mb-1">
                      Prediction Error
                    </h3>
                    <p className="text-sm text-gray-300">{error}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Loading state */}
            {loading && (
              <div className="glass-card p-12 text-center fade-in-up">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-teal-500/20 mb-4">
                  <div className="spinner w-12 h-12"></div>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  Analyzing {ticker}...
                </h3>
                <p className="text-sm text-gray-400">
                  Training model and generating predictions
                </p>
              </div>
            )}

            {/* Prediction results */}
            {predictionData && !loading && (
              <>
                {/* Price cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Current price card */}
                  <div className="fade-in-up stagger-1">
                    <PriceCard
                      title="Current Price"
                      price={predictionData.current_price}
                      icon={null}
                      isPrediction={false}
                    />
                  </div>

                  {/* Predicted price card */}
                  <div className="fade-in-up stagger-2">
                    <PriceCard
                      title={`Predicted Price (${predictionDays} day${predictionDays > 1 ? 's' : ''})`}
                      price={predictionData.predicted_price}
                      change={predictionData.prediction_change}
                      changePercent={predictionData.prediction_change_percent}
                      isPrediction={true}
                      icon={Sparkles}
                    />
                  </div>
                </div>

                {/* Stock chart */}
                <StockChart
                  historicalData={predictionData.historical_data}
                  predictedData={predictionData.predicted_data}
                  currentPrice={predictionData.current_price}
                />

                {/* Prediction info */}
                <div className="glass-card p-4 fade-in-up stagger-5">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="text-teal-400 flex-shrink-0 mt-0.5" size={18} />
                    <div>
                      <h4 className="text-sm font-semibold text-white mb-1">
                        Important Disclaimer
                      </h4>
                      <p className="text-xs text-gray-400 leading-relaxed">
                        This prediction is generated by a machine learning model for educational purposes only.
                        Stock prices are influenced by many factors including market sentiment, news, and economic indicators.
                        Do not use these predictions for actual investment decisions.
                        Past performance does not guarantee future results.
                      </p>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Empty state - shown when no prediction yet */}
            {!predictionData && !loading && !error && (
              <div className="glass-card p-12 text-center fade-in-up">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-teal-500/20 mb-4">
                  <Sparkles className="text-teal-400" size={32} />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  Ready to Predict
                </h3>
                <p className="text-sm text-gray-400 max-w-md mx-auto">
                  Enter a stock ticker symbol and select a prediction period to generate
                  AI-powered price predictions based on historical data analysis.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500">
            Powered by Linear Regression Machine Learning • Data from Yahoo Finance
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
