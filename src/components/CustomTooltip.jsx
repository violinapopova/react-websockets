import React from 'react';
import { formatTime } from '../utils/helpers';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="p-3 bg-gray-800/90 text-white rounded-lg shadow-xl border border-blue-500">
        <p className="font-bold text-sm mb-1">Time: {formatTime(data.time)}</p>
        <p className="text-xs">Close: <span className="text-green-400 font-semibold">{parseFloat(data.close).toFixed(2)}</span></p>
        <p className="text-xs">Open: <span className="text-gray-400">{parseFloat(data.open).toFixed(2)}</span></p>
        <p className="text-xs">High: <span className="text-yellow-400">{parseFloat(data.high).toFixed(2)}</span></p>
        <p className="text-xs">Low: <span className="text-red-400">{parseFloat(data.low).toFixed(2)}</span></p>
      </div>
    );
  }
  return null;
};

export default CustomTooltip;