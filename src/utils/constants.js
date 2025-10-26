export const SYMBOL = 'BTCUSDT';
export const INTERVAL = '1m';
export const BINANCE_WS_URL = `wss://stream.binance.com:9443/stream?streams=${SYMBOL.toLowerCase()}@kline_${INTERVAL}`;