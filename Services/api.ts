import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface MetalData {
  price: number;
  timestamp: number;
  open?: number;
  close?: number;
}

export const useMetalPrice = (symbol: string) => {
  const [data, setData] = useState<MetalData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPrice = async () => {
      try {
        const apiKey = '4b9cf4e59cafe0ceedabedbbbdf83052';
        const res = await fetch(`https://api.metalpriceapi.com/v1/latest?api_key=${apiKey}&base=USD&currencies=${symbol}`);
        if (!res.ok) throw new Error('API error');
        const json = await res.json();
        const price = json.rates[`USD${symbol}`];
        setData({ price, timestamp: json.timestamp });
      } catch (err: unknown) {
        setError((err as Error)?.message || 'Failed to fetch price');
      } finally {
        setLoading(false);
      }
    };
    fetchPrice();
    const interval = setInterval(fetchPrice, 60000); // Poll every minute
    return () => clearInterval(interval);
  }, [symbol]);

  return { data, loading, error };
};
