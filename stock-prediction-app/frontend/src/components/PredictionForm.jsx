/**
 * PredictionForm Component
 *
 * Form for selecting prediction period and triggering predictions.
 * Includes dropdown for time period selection and submit button.
 */

import React from 'react';
import { Calendar, Loader2 } from 'lucide-react';

const PredictionForm = ({ days, onChange, onSubmit, loading, disabled }) => {
  // Predefined prediction periods
  const predictionOptions = [
    { value: 1, label: '1 Day', description: 'Next trading day' },
    { value: 7, label: '1 Week', description: '7 days ahead' },
    { value: 30, label: '1 Month', description: '30 days ahead' },
  ];

  return (
    <div className="space-y-4">
      {/* Prediction Period Selection */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-300">
          Prediction Period
        </label>
        <div className="relative">
          {/* Icon */}
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-teal-400 pointer-events-none">
            <Calendar size={20} />
          </div>

          {/* Select dropdown */}
          <select
            value={days}
            onChange={(e) => onChange(parseInt(e.target.value))}
            disabled={disabled || loading}
            className="select-field pl-12 pr-10"
          >
            {predictionOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label} - {option.description}
              </option>
            ))}
          </select>

          {/* Custom dropdown arrow */}
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
            <svg
              className="w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <button
        onClick={onSubmit}
        disabled={disabled || loading}
        className="btn-primary w-full flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <Loader2 className="animate-spin" size={20} />
            <span>Analyzing Stock Data...</span>
          </>
        ) : (
          <>
            <TrendingUp size={20} />
            <span>Generate Prediction</span>
          </>
        )}
      </button>
    </div>
  );
};

// Import icon for button
import { TrendingUp } from 'lucide-react';

export default PredictionForm;
