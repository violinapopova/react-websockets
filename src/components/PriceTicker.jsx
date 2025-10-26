import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const PriceTicker = ({ displayPrice, displayChange, isUp, isDown }) => {
    return (
        <div className="mb-8 p-4 bg-gray-700 rounded-lg flex justify-between items-center shadow-inner">
            <div>
                <p className="text-sm text-gray-400 font-medium">Last Close Price (USDT)</p>
                <p className={`text-5xl font-mono transition-colors duration-500 ${isUp ? 'text-green-400' : isDown ? 'text-red-400' : 'text-gray-100'}`}>
                    ${displayPrice}
                </p>
            </div>
            <div className={`flex items-center text-lg font-semibold transition-colors duration-500 ${isUp ? 'text-green-400' : isDown ? 'text-red-400' : 'text-gray-300'}`}>
                {isUp ? <TrendingUp className="w-6 h-6 mr-1" /> : isDown ? <TrendingDown className="w-6 h-6 mr-1" /> : null}
                {displayChange}
            </div>
        </div>
    );
};

export default PriceTicker;