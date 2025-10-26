import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { RefreshCw, BarChart } from 'lucide-react';
import PriceTicker from './components/PriceTicker';
import CryptoChart from './components/CryptoChart';
import { generateMockData } from './utils/helpers';

const SYMBOL = 'BTCUSDT';
const INTERVAL = '1m'; 
const BINANCE_WS_URL = `wss://stream.binance.com:9443/ws/${SYMBOL.toLowerCase()}@kline_${INTERVAL}`;

const App = () => {
  const [chartData, setChartData] = useState([]);
  const [priceChange, setPriceChange] = useState(0);
  const [loading, setLoading] = useState(true);
  const wsRef = useRef(null);
  const reconnectTimeoutRef = useRef(null);

  useEffect(() => {
    const initData = async () => {
      const data = await generateMockData();
      if (data.length > 0) {
        setChartData(data);
      }
    };
    initData();
  }, []);

  const isUp = priceChange > 0;
  const isDown = priceChange < 0;

  const { displayPrice, displayChange } = useMemo(() => {
    const latestData = chartData[chartData.length - 1] || {};
    const price = latestData.close ? parseFloat(latestData.close) : 0;
    const open = chartData[0] ? parseFloat(chartData[0].open) : price;
    const change = price - open;
    const changePercent = open === 0 ? 0 : (change / open) * 100;

    return {
      displayPrice: price.toFixed(2),
      displayChange: `${change > 0 ? '+' : ''}${change.toFixed(2)} (${changePercent.toFixed(2)}%)`,
    };
  }, [chartData]);



  const handleWebSocketMessage = useCallback((event) => {
    try {
      const message = JSON.parse(event.data);
      
      if (message.k) {
        setLoading(false);
        const kline = message.k;
        const newClosePrice = parseFloat(kline.c);

        setChartData(prevData => {
          const newData = [...prevData];
          const lastIndex = newData.length - 1;

          if (kline.x === false && lastIndex >= 0) {
            const currentCandle = newData[lastIndex];

            const previousPrice = parseFloat(currentCandle.close);
            setPriceChange(newClosePrice - previousPrice);

            const updatedCandle = {
              ...currentCandle,
              close: newClosePrice.toFixed(2),
              high: Math.max(parseFloat(currentCandle.high), newClosePrice).toFixed(2),
              low: Math.min(parseFloat(currentCandle.low), newClosePrice).toFixed(2),
            };

            newData[lastIndex] = updatedCandle;

            return newData;

          } else if (kline.x === true) {
            const newCandle = {
              time: kline.t,
              open: parseFloat(kline.o).toFixed(2),
              high: parseFloat(kline.h).toFixed(2),
              low: parseFloat(kline.l).toFixed(2),
              close: newClosePrice.toFixed(2),
            };

            setPriceChange(0);

            return [...prevData.slice(1), newCandle];
          }
          return prevData;
        });
      }
    } catch (error) {
      console.error("Error processing WebSocket message:", error);
    }
  }, []);

  const connectWebSocket = useCallback(() => {
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }

    const ws = new WebSocket(BINANCE_WS_URL);
    wsRef.current = ws;
    setLoading(true);

    ws.onopen = () => {
      console.log('WebSocket connection established.');
      clearTimeout(reconnectTimeoutRef.current);
      setLoading(false);
    };

    ws.onmessage = handleWebSocketMessage;

    ws.onclose = (event) => {
      console.warn('WebSocket closed. Attempting reconnect in 3 seconds.', event.code);
      setLoading(true);
      reconnectTimeoutRef.current = setTimeout(connectWebSocket, 3000);
    };

    ws.onerror = (error) => {
      console.error('WebSocket error:', error);
      ws.close();
    };
  }, [handleWebSocketMessage]);

  useEffect(() => {
    connectWebSocket();

    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
      clearTimeout(reconnectTimeoutRef.current);
    };
  }, [connectWebSocket]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-4 sm:p-8 flex flex-col items-center">
      <div className="w-full max-w-4xl bg-gray-800 rounded-xl shadow-2xl p-4 sm:p-6 transition-all duration-300">

        <div className="flex justify-between items-start mb-6">
          <div className="flex flex-col">
            <h1 className="text-3xl font-extrabold flex items-center text-blue-400">
              <BarChart className="w-6 h-6 mr-2" />
              {SYMBOL} Live Price
              <span className="text-sm font-medium ml-3 px-2 py-0.5 bg-blue-600 rounded-full tracking-wider">{INTERVAL}</span>
            </h1>
            <p className="text-sm text-gray-400 mt-1">Real-time K-Line data from Binance</p>
          </div>
          <button
            onClick={connectWebSocket}
            className="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-md transition duration-150 ease-in-out flex items-center"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            <span className="ml-2 hidden sm:inline">{loading ? 'Connecting...' : 'Reconnect'}</span>
          </button>
        </div>

        <PriceTicker
            displayPrice={displayPrice}
            displayChange={displayChange}
            isUp={isUp}
            isDown={isDown}
        />

        {chartData.length > 0 ? (
          <CryptoChart
              chartData={chartData}
              loading={loading}
              isUp={isUp}
              isDown={isDown}
          />
        ) : (
          <div className="h-96 w-full bg-gray-700 rounded-lg p-2" style={{ height: '400px', width: '100%' }}>
            <div className="flex justify-center items-center h-full text-blue-400 text-xl">
              <RefreshCw className="w-6 h-6 mr-2 animate-spin" />
              Loading initial data...
            </div>
          </div>
        )}

        <div className="text-center mt-4 text-xs text-gray-500">
          Chart displays the last 30 minutes of data. Updates occur in real-time.
        </div>
      </div>
    </div>
  );
};

export default App;
