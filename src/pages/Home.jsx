import { useState, useRef, useEffect } from 'react';
import { useFetchCrypto } from '../hooks/useFetchCrypto';
import { useCrypto } from '../context/CryptoContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import MarketChart from '../components/MarketChart';

const Home = () => {
  const { loading, error } = useFetchCrypto();
  const { coins, currency, setCurrency } = useCrypto();
  const [search, setSearch] = useLocalStorage('cryptoSearch', '');
  const searchRef = useRef(null);

  // useRef: auto-focus the search input on page load
  useEffect(() => {
    searchRef.current?.focus();
  }, []);

  const filtered = coins.filter(coin =>
    coin.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return (
    <div className="flex items-center justify-center h-64 text-cyan-400 text-xl animate-pulse">
      ⛓️ Scanning Blockchain...
    </div>
  );

  if (error) return (
    <div className="text-red-400 text-center mt-10">❌ {error}</div>
  );

  return (
    <div className="p-6 bg-gray-900 min-h-screen text-white">
      {/* Currency Switcher */}
      <div className="flex gap-3 mb-4">
        {['usd', 'eur', 'php'].map(c => (
          <button
            key={c}
            onClick={() => setCurrency(c)}
            className={`px-4 py-1 rounded-full text-sm font-bold uppercase ${
              currency === c ? 'bg-cyan-500 text-black' : 'bg-gray-700 text-white'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Search Bar */}
      <input
        ref={searchRef}
        type="text"
        placeholder="🔍 Search coins..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:border-cyan-400 mb-4"
      />

      {/* Coin Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-gray-400 border-b border-gray-700">
              <th className="text-left py-2">#</th>
              <th className="text-left py-2">Coin</th>
              <th className="text-right py-2">Price</th>
              <th className="text-right py-2">24h Change</th>
              <th className="text-right py-2">Market Cap</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((coin, i) => {
              const isPositive = coin.price_change_percentage_24h >= 0;
              return (
                <tr key={coin.id} className="border-b border-gray-800 hover:bg-gray-800 transition">
                  <td className="py-3 text-gray-500">{i + 1}</td>
                  <td className="py-3 flex items-center gap-2">
                    <img src={coin.image} alt={coin.name} className="w-6 h-6" />
                    <span className="font-semibold">{coin.name}</span>
                    <span className="text-gray-500 uppercase text-xs">{coin.symbol}</span>
                  </td>
                  <td className="py-3 text-right font-mono">
                    {coin.current_price.toLocaleString()} {currency.toUpperCase()}
                  </td>
                  <td className={`py-3 text-right font-bold ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                    {isPositive ? '▲' : '▼'} {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
                  </td>
                  <td className="py-3 text-right text-gray-400">
                    ${coin.market_cap.toLocaleString()}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Line Chart */}
      <MarketChart />
    </div>
  );
};

export default Home;