import { useState, useEffect } from 'react';
import { useCrypto } from '../context/CryptoContext';

export const useFetchCrypto = () => {
  const { setCoins, currency } = useCrypto();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMarket = async () => {
      setLoading(true);
      setError(null);

      // Check cache first
      const cacheKey = `crypto_cache_${currency}`;
      const cached = localStorage.getItem(cacheKey);
      const cacheTime = localStorage.getItem(`${cacheKey}_time`);
      const thirtyMinutes = 30 * 60 * 1000;

      // If we have cached data that's still fresh, use it immediately
      if (cached && cacheTime && Date.now() - cacheTime < thirtyMinutes) {
        setCoins(JSON.parse(cached));
        setLoading(false);
        return;
      }

      try {
        // Wait 1 second before fetching to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 1000));

        const res = await fetch(
          `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency}&order=market_cap_desc&per_page=10&page=1`
        );

        if (res.status === 429) {
          // Rate limited — use cached data if available
          if (cached) {
            setCoins(JSON.parse(cached));
            setLoading(false);
            return;
          }
          throw new Error("Too many requests. Please wait a moment.");
        }

        if (!res.ok) throw new Error("The Market is closed (API Error)");

        const data = await res.json();
        setCoins(data);

        // Save to cache
        localStorage.setItem(cacheKey, JSON.stringify(data));
        localStorage.setItem(`${cacheKey}_time`, Date.now());

      } catch (err) {
        // Always fall back to cache if available
        if (cached) {
          setCoins(JSON.parse(cached));
        } else {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchMarket();
  }, [currency, setCoins]);

  return { loading, error };
};