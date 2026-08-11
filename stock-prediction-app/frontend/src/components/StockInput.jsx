/**
 * StockInput Component
 *
 * Input field for entering stock ticker symbols.
 * Features auto-uppercase conversion and validation.
 */

import React from 'react';
import { TrendingUp } from 'lucide-react';

const StockInput = ({ value, onChange, disabled }) => {
  // Handle input change and convert to uppercase
  const handleChange = (e) => {
    const upperValue = e.target.value.toUpperCase();
    onChange(upperValue);
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-300">
        Stock Ticker Symbol
      </label>
      <div className="relative">
        {/* Icon */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-teal-400">
          <TrendingUp size={20} />
        </div>

        {/* Input field */}
        <input
          type="text"
          value={value}
          onChange={handleChange}
          disabled={disabled}
          placeholder="e.g., AAPL, TSLA, MSFT"
          maxLength={10}
          className="input-field pl-12"
        />
      </div>

      {/* Helper text */}
      <p className="text-xs text-gray-500">
        Enter a valid stock ticker symbol (e.g., AAPL for Apple, TSLA for Tesla)
      </p>
    </div>
  );
};

export default StockInput;
