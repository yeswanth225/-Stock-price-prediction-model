/**
 * PriceCard Component
 *
 * Displays current and predicted stock prices with change indicators.
 * Shows price comparison and percentage change with color coding.
 */

import React from 'react';
import { DollarSign, TrendingUp, TrendingDown } from 'lucide-react';

const PriceCard = ({ title, price, change, changePercent, isPrediction, icon: Icon }) => {
  // Determine if the change is positive or negative
  const isPositive = change >= 0;
  const changeColor = isPositive ? 'text-green-400' : 'text-red-400';
  const bgGlow = isPositive ? 'shadow-glow-teal' : 'shadow-glow-cyan';

  return (
    <div className={`glass-card p-6 ${isPrediction ? bgGlow : ''}`}>
      {/* Header with icon */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-400">{title}</h3>
        {Icon && (
          <div className="text-teal-400">
            <Icon size={20} />
          </div>
        )}
      </div>

      {/* Price display */}
      <div className="space-y-2">
        <div className="text-3xl font-bold text-white">
          ${price.toFixed(2)}
        </div>

        {/* Change indicator */}
        {change !== undefined && changePercent !== undefined && (
          <div className={`flex items-center gap-2 ${changeColor}`}>
            {isPositive ? (
              <TrendingUp size={16} />
            ) : (
              <TrendingDown size={16} />
            )}
            <span className="text-sm font-semibold">
              {isPositive ? '+' : ''}${change.toFixed(2)} ({isPositive ? '+' : ''}{changePercent.toFixed(2)}%)
            </span>
          </div>
        )}
      </div>

      {/* Prediction badge */}
      {isPrediction && (
        <div className="mt-4 pt-4 border-t border-white/10">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-teal-500/20 text-teal-400 text-xs font-medium">
            <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse"></span>
            AI Prediction
          </span>
        </div>
      )}
    </div>
  );
};

export default PriceCard;
