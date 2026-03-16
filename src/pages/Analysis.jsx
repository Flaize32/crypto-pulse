import { useState } from 'react';
import { useCrypto } from '../context/CryptoContext';
import { 
  BarChart, Bar, LineChart, Line,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid 
} from 'recharts';

const Analysis = () => {
  const { coins, currency } = useCrypto();
  const [chartType, setChartType] = useState('bar');

  const chartData = coins.map(coin => ({
    name: coin.symbol.toUpperCase(),
    marketCap: (coin.market_cap / 1e9).toFixed(2),
    volume: (coin.total_volume / 1e9).toFixed(2),
  }));

  const commonProps = {
    data: chartData,
    children: (
      <>
        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
        <XAxis dataKey="name" stroke="#94a3b8" />
        <YAxis stroke="#94a3b8" />
        <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', color: '#fff' }} />
      </>
    )
  };

  return (
    <div className="p-6 bg-gray-900 min-h-screen text-white">
      <h1 className="text-2xl font-bold text-cyan-400 mb-6">📊 Market Analysis</h1>

      <div className="bg-gray-800 rounded-xl p-4 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg">Market Cap vs Volume (Billions {currency.toUpperCase()})</h2>

          {/* Chart Type Toggle */}
          <div className="flex gap-2">
            <button
              onClick={() => setChartType('bar')}
              className={`px-4 py-1 rounded-full text-sm font-bold ${
                chartType === 'bar' 
                  ? 'bg-cyan-500 text-black' 
                  : 'bg-gray-700 text-white'
              }`}
            >
              📊 Bar
            </button>
            <button
              onClick={() => setChartType('line')}
              className={`px-4 py-1 rounded-full text-sm font-bold ${
                chartType === 'line' 
                  ? 'bg-cyan-500 text-black' 
                  : 'bg-gray-700 text-white'
              }`}
            >
              📈 Line
            </button>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={300}>
          {chartType === 'bar' ? (
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', color: '#fff' }} />
              <Bar dataKey="marketCap" fill="#22d3ee" name="Market Cap (B)" radius={[4,4,0,0]} />
              <Bar dataKey="volume" fill="#818cf8" name="Volume (B)" radius={[4,4,0,0]} />
            </BarChart>
          ) : (
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', color: '#fff' }} />
              <Line type="monotone" dataKey="marketCap" stroke="#22d3ee" strokeWidth={2} dot={{ fill: '#22d3ee' }} name="Market Cap (B)" />
              <Line type="monotone" dataKey="volume" stroke="#818cf8" strokeWidth={2} dot={{ fill: '#818cf8' }} name="Volume (B)" />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {coins.slice(0, 6).map(coin => (
          <div key={coin.id} className="bg-gray-800 rounded-lg p-4 flex items-center gap-4">
            <img src={coin.image} alt={coin.name} className="w-10 h-10" />
            <div>
              <p className="font-bold">{coin.name}</p>
              <p className="text-gray-400 text-sm">Rank #{coin.market_cap_rank}</p>
            </div>
            <div className="ml-auto text-right">
              <p className="font-mono">{coin.current_price.toLocaleString()}</p>
              <p className={coin.price_change_percentage_24h >= 0 ? 'text-green-400 text-sm' : 'text-red-400 text-sm'}>
                {coin.price_change_percentage_24h?.toFixed(2)}%
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Analysis;