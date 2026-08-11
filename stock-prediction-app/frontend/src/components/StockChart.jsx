/**
 * StockChart Component
 *
 * Interactive line chart showing historical and predicted stock prices.
 * Uses Recharts library for responsive, animated visualizations.
 */

import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine
} from 'recharts';

const StockChart = ({ historicalData, predictedData, currentPrice }) => {
  // Combine historical and predicted data for the chart
  const chartData = [
    ...historicalData.map(item => ({
      date: item.date,
      actual: item.price,
      predicted: null,
      type: 'historical'
    })),
    // Add transition point (current price appears in both lines)
    {
      date: historicalData[historicalData.length - 1]?.date,
      actual: currentPrice,
      predicted: currentPrice,
      type: 'transition'
    },
    ...predictedData.map(item => ({
      date: item.date,
      actual: null,
      predicted: item.price,
      type: 'predicted'
    }))
  ];

  // Custom tooltip component
  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload || payload.length === 0) return null;

    const data = payload[0].payload;
    const isHistorical = data.type === 'historical' || data.type === 'transition';
    const isPredicted = data.type === 'predicted' || data.type === 'transition';

    return (
      <div className="glass-card p-4 border border-white/20">
        <p className="text-xs text-gray-400 mb-2">{label}</p>

        {isHistorical && data.actual && (
          <div className="flex items-center gap-2 mb-1">
            <div className="w-3 h-3 rounded-full bg-cyan-400"></div>
            <span className="text-sm text-white">
              Actual: <span className="font-bold">${data.actual.toFixed(2)}</span>
            </span>
          </div>
        )}

        {isPredicted && data.predicted && data.type !== 'transition' && (
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-teal-400"></div>
            <span className="text-sm text-white">
              Predicted: <span className="font-bold">${data.predicted.toFixed(2)}</span>
            </span>
          </div>
        )}

        {data.type === 'transition' && (
          <div className="text-xs text-teal-400 mt-2 font-medium">
            Current Price
          </div>
        )}
      </div>
    );
  };

  // Custom legend component
  const CustomLegend = () => (
    <div className="flex items-center justify-center gap-6 mt-4">
      <div className="flex items-center gap-2">
        <div className="w-3 h-0.5 bg-cyan-400"></div>
        <span className="text-sm text-gray-400">Historical Price</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-3 h-0.5 bg-teal-400"></div>
        <span className="text-sm text-gray-400">Predicted Price</span>
      </div>
    </div>
  );

  // Format date for X-axis
  const formatXAxis = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  // Format price for Y-axis
  const formatYAxis = (value) => {
    return `$${value.toFixed(0)}`;
  };

  return (
    <div className="glass-card p-6 fade-in-up stagger-4">
      {/* Header */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-white mb-1">Price Chart</h3>
        <p className="text-sm text-gray-400">
          Historical data and AI-powered predictions
        </p>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={400}>
        <LineChart
          data={chartData}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          {/* Grid */}
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="rgba(255, 255, 255, 0.1)"
            vertical={false}
          />

          {/* X-axis (dates) */}
          <XAxis
            dataKey="date"
            tickFormatter={formatXAxis}
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
            tickLine={false}
          />

          {/* Y-axis (prices) */}
          <YAxis
            tickFormatter={formatYAxis}
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
            tickLine={false}
            domain={['auto', 'auto']}
          />

          {/* Tooltip */}
          <Tooltip content={<CustomTooltip />} />

          {/* Legend */}
          <Legend content={<CustomLegend />} />

          {/* Reference line for current price */}
          <ReferenceLine
            y={currentPrice}
            stroke="#4fd1c5"
            strokeDasharray="5 5"
            strokeOpacity={0.3}
          />

          {/* Historical price line */}
          <Line
            type="monotone"
            dataKey="actual"
            stroke="#67e8f9"
            strokeWidth={2}
            dot={false}
            name="Historical"
            connectNulls={false}
          />

          {/* Predicted price line */}
          <Line
            type="monotone"
            dataKey="predicted"
            stroke="#4fd1c5"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={{ fill: '#4fd1c5', r: 3 }}
            name="Predicted"
            connectNulls={false}
          />
        </LineChart>
      </ResponsiveContainer>

      {/* Chart info */}
      <div className="mt-4 pt-4 border-t border-white/10">
        <p className="text-xs text-gray-500">
          The chart shows the last 90 days of historical prices (solid line)
          and predicted future prices (dashed line) based on linear regression analysis.
        </p>
      </div>
    </div>
  );
};

export default StockChart;
