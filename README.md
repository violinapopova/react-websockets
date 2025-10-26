# 📈 Live Crypto Price Chart (BTC/USDT)

This is a real-time cryptocurrency price chart application built using React and powered by the Binance WebSocket API. It fetches live K-Line (candlestick) data for a specified trading pair and visualizes the updates instantly using the Recharts library.

<img width="897" height="695" alt="Screenshot 2025-10-26 at 20 43 04" src="https://github.com/user-attachments/assets/be3c7312-e0bd-4f75-b8c5-742562bac21d" />

## ✨ Features

- **Real-Time Data**: Streams live price updates using Binance's free public WebSocket feed
- **K-Line Integration**: Processes continuous updates for the current unclosed candle (open, high, low, close)
- **Responsive Chart**: Displays price data using a responsive line chart powered by Recharts
- **Live Price Ticker**: Features a prominent ticker that updates in real-time, showing price and percentage change
- **Automatic Reconnection**: Attempts to reconnect automatically if the WebSocket connection is lost
- **Dynamic Price Indicator**: Color-coded price changes (green for up, red for down) with trend icons
- **Smart Data Management**: Maintains a rolling window of the last 30 data points for optimal performance

## 🛠️ Technology Stack

- **Frontend**: React 18 (Hooks: useState, useEffect, useCallback, useMemo)
- **Styling**: Tailwind CSS (utility classes used directly in JSX)
- **Data Visualization**: Recharts
- **Build Tool**: Vite
- **API**: Binance Public WebSocket API
- **Icons**: Lucide React

## 🚀 Setup and Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation Steps

1. Clone the repository:
```bash
git clone https://github.com/yourusername/react-advanced-code-examples.git
cd react-advanced-code-examples/react-websockets
```

2. Install dependencies:
```bash
yarn install
# or
npm install
```

3. Start the development server:
```bash
yarn dev
# or
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## ⚙️ Configuration

The market data feed is configured using constants at the top of the `src/App.jsx` file:

```javascript
const SYMBOL = 'BTCUSDT'; // Change to 'ETHUSDT', 'SOLUSDT', etc.
const INTERVAL = '1m';    // Change to '5m', '1h', or '1d' for different timeframes
```

The WebSocket URL is automatically constructed using these variables:

```javascript
const BINANCE_WS_URL = `wss://stream.binance.com:9443/ws/${SYMBOL.toLowerCase()}@kline_${INTERVAL}`;
```

### Customizing the Trading Pair

To track a different cryptocurrency, simply change the `SYMBOL` constant:

- `BTCUSDT` - Bitcoin
- `ETHUSDT` - Ethereum  
- `BNBUSDT` - Binance Coin
- `ADAUSDT` - Cardano
- `SOLUSDT` - Solana
- And many more available on Binance

### Customizing the Time Interval

Adjust the `INTERVAL` to change the time granularity:

- `1m` - 1 minute (current setting)
- `5m` - 5 minutes
- `15m` - 15 minutes
- `1h` - 1 hour
- `1d` - 1 day

## 💻 How It Works

### Connection Management

The `App` component initializes a WebSocket connection to the Binance K-Line endpoint (`@kline_1m`) upon component mount. The connection is automatically established when the component loads.

### Data Handling (`handleWebSocketMessage`)

When a message arrives from the WebSocket:

1. **Open Candle** (`kline.x === false`):
   - The existing last data point in the `chartData` array is updated
   - Close, high, and low prices are recalculated
   - The price ticker immediately reflects the latest change
   - Price change is calculated and displayed with appropriate color coding

2. **Closed Candle** (`kline.x === true`):
   - A new data point is appended to the `chartData` array
   - The oldest data point is removed to maintain a history of the last 30 candles
   - Price change is reset to zero for the new candle

### Visualization

The `CryptoChart` component renders the `chartData` using a `LineChart` from Recharts, ensuring responsiveness with `ResponsiveContainer`. The chart dynamically colors the line based on price direction (green for up, red for down).

### State Management

The main `App` component manages:
- `chartData`: Array of price data points for the chart
- `priceChange`: Current price change value for styling
- `loading`: Connection status

Derived values are passed down to the `PriceTicker` and `CryptoChart` components as props.

### Component Architecture

```
App
├── PriceTicker (displays current price and change)
├── CryptoChart (renders the line chart)
    └── CustomTooltip (hover tooltip with OHLC data)
```

## 🎨 Key Components

### `PriceTicker`
Displays the current price and change percentage with color-coded indicators. Shows trending up/down icons based on price direction.

### `CryptoChart`
Renders the responsive line chart using Recharts' `ResponsiveContainer` and `LineChart` components. Handles loading states and data visualization.

### `CustomTooltip`
Provides detailed OHLC (Open, High, Low, Close) information when hovering over data points on the chart.

## 🔄 Auto-Reconnection

If the WebSocket connection is lost, the application will automatically attempt to reconnect after 3 seconds. The loading indicator will show during reconnection attempts.

## 📊 Data Display

- **Historical Data**: Shows the last 30 minutes of price data
- **Real-Time Updates**: Updates every second as new data arrives from Binance
- **Rolling Window**: Automatically removes old data points to maintain performance

## 🛡️ Error Handling

- Gracefully handles WebSocket errors and connection failures
- Falls back to empty chart if initial API call fails
- Continues operation even during intermittent connection issues

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📄 Acknowledgments

- [Binance](https://www.binance.com/) for providing the free WebSocket API
- [Recharts](https://recharts.org/) for the excellent charting library
- [Tailwind CSS](https://tailwindcss.com/) for utility-first styling
- [Lucide](https://lucide.dev/) for beautiful icons

