import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { RefreshCw } from 'lucide-react';
import { formatTime } from '../utils/helpers';
import CustomTooltip from './CustomTooltip';

const CryptoChart = ({ chartData, loading, isUp, isDown }) => {
    return (
        <div className="bg-gray-700 rounded-lg p-4" style={{ height: '400px', width: '100%' }}>
            {loading ? (
                <div className="flex justify-center items-center h-full text-blue-400 text-xl">
                    <RefreshCw className="w-6 h-6 mr-2 animate-spin" />
                    Establishing connection...
                </div>
            ) : (
                <div style={{ width: '100%', height: '100%' }}>
                    <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                        data={chartData}
                        margin={{ top: 10, right: 30, left: 0, bottom: 5 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" stroke="#4B5563" />
                        <XAxis
                            dataKey="time"
                            tickFormatter={formatTime}
                            stroke="#9CA3AF"
                            tick={{ fontSize: 10 }}
                            axisLine={false}
                            tickLine={false}
                        />
                        <YAxis
                            dataKey="close"
                            orientation="right"
                            domain={['auto', 'auto']}
                            stroke="#9CA3AF"
                            tick={{ fontSize: 10 }}
                            tickFormatter={(value) => `$${parseFloat(value).toFixed(0)}`}
                            axisLine={false}
                            tickLine={false}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Line
                            type="monotone"
                            dataKey="close"
                            stroke={isUp ? '#34D399' : isDown ? '#F87171' : '#9CA3AF'}
                            strokeWidth={2}
                            dot={false}
                            isAnimationActive={false}
                        />
                    </LineChart>
                    </ResponsiveContainer>
                </div>
            )}
        </div>
    );
};

export default CryptoChart;