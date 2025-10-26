export const formatTime = (timestamp) => {
  const date = new Date(timestamp);
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
};

export const generateMockData = async () => {
  try {
    const response = await fetch('https://api.binance.com/api/v3/ticker/price?symbol=BTCUSDT');
    const data = await response.json();
    const currentPrice = parseFloat(data.price);
    
    const mockData = [];
    const now = Date.now();
    for (let i = 29; i >= 0; i--) {
      const time = now - (i * 60 * 1000);
      const open = currentPrice + (Math.random() - 0.5) * 200;
      const close = open + (Math.random() - 0.5) * 100;
      const high = Math.max(open, close) + Math.random() * 50;
      const low = Math.min(open, close) - Math.random() * 50;
      mockData.push({
        time,
        open: open.toFixed(2),
        close: close.toFixed(2),
        high: high.toFixed(2),
        low: low.toFixed(2),
      });
    }
    return mockData;
  } catch (error) {
    console.error('Failed to fetch current price, using fallback:', error);
    return [];
  }
};