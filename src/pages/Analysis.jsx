import { useCrypto } from '../context/CryptoContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const Analysis = () => {
  const { coins, currency } = useCrypto();

  const chartData = coins.map(coin => ({
    name: coin.symbol.toUpperCase(),
    marketCap: (coin.market_cap / 1e9).toFixed(2),
    volume: (coin.total_volume / 1e9).toFixed(2),
  }));

  return (
    <div className="p-6 bg-gray-900 min-h-screen text-white">
      <h1 className="text-2xl font-bold text-cyan-400 mb-6">📊 Market Analysis</h1>

      <div className="bg-gray-800 rounded-xl p-4 mb-6">
        <h2 className="text-lg mb-4">Market Cap vs Volume (Billions {currency.toUpperCase()})</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <XAxis dataKey="name" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', color: '#fff' }} />
            <Bar dataKey="marketCap" fill="#22d3ee" name="Market Cap (B)" radius={[4,4,0,0]} />
            <Bar dataKey="volume" fill="#818cf8" name="Volume (B)" radius={[4,4,0,0]} />
          </BarChart>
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