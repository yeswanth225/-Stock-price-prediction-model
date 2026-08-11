/**
 * MetricsCard Component
 *
 * Displays machine learning model performance metrics.
 * Shows MAE, RMSE, confidence score, and training information.
 */

import React from 'react';
import { Activity, Target, Database, Award } from 'lucide-react';

const MetricsCard = ({ metrics }) => {
  // Individual metric display component
  const MetricItem = ({ icon: Icon, label, value, unit }) => (
    <div className="flex items-start gap-3">
      <div className="mt-1 text-teal-400">
        <Icon size={18} />
      </div>
      <div className="flex-1">
        <p className="text-xs text-gray-400 mb-1">{label}</p>
        <p className="text-lg font-semibold text-white">
          {value}
          {unit && <span className="text-sm text-gray-400 ml-1">{unit}</span>}
        </p>
      </div>
    </div>
  );

  // Calculate confidence level text and color
  const getConfidenceLevel = (score) => {
    if (score >= 80) return { text: 'High Confidence', color: 'text-green-400' };
    if (score >= 60) return { text: 'Moderate Confidence', color: 'text-yellow-400' };
    return { text: 'Low Confidence', color: 'text-red-400' };
  };

  const confidenceLevel = getConfidenceLevel(metrics.confidence_score);

  return (
    <div className="glass-card p-6">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <Activity className="text-teal-400" size={20} />
        <h3 className="text-lg font-semibold text-white">Model Performance</h3>
      </div>

      {/* Metrics grid */}
      <div className="space-y-4">
        {/* Mean Absolute Error */}
        <MetricItem
          icon={Target}
          label="Mean Absolute Error"
          value={`$${metrics.mae.toFixed(2)}`}
          unit="avg error"
        />

        {/* Root Mean Squared Error */}
        <MetricItem
          icon={Activity}
          label="Root Mean Squared Error"
          value={`$${metrics.rmse.toFixed(2)}`}
          unit="RMSE"
        />

        {/* Confidence Score */}
        <div className="pt-4 border-t border-white/10">
          <div className="flex items-start gap-3">
            <div className="mt-1 text-teal-400">
              <Award size={18} />
            </div>
            <div className="flex-1">
              <p className="text-xs text-gray-400 mb-2">Confidence Score</p>

              {/* Progress bar */}
              <div className="relative w-full h-2 bg-dark-700 rounded-full overflow-hidden mb-2">
                <div
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-teal-500 to-cyan-500 transition-all duration-500"
                  style={{ width: `${metrics.confidence_score}%` }}
                ></div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-lg font-semibold text-white">
                  {metrics.confidence_score.toFixed(1)}%
                </span>
                <span className={`text-xs font-medium ${confidenceLevel.color}`}>
                  {confidenceLevel.text}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Training info */}
        <div className="pt-4 border-t border-white/10">
          <MetricItem
            icon={Database}
            label="Training Data"
            value={`${metrics.train_size} / ${metrics.test_size}`}
            unit="train / test"
          />
        </div>
      </div>

      {/* Info footer */}
      <div className="mt-6 pt-4 border-t border-white/10">
        <p className="text-xs text-gray-500 leading-relaxed">
          Lower MAE and RMSE indicate better prediction accuracy.
          Confidence score represents the model's reliability based on historical performance.
        </p>
      </div>
    </div>
  );
};

export default MetricsCard;
