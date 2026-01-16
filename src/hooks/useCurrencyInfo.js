import { useEffect, useState } from "react";

export default function useCurrencyInfo(currency) {
  const [data, setData] = useState({});

  useEffect(() => {
    async function fetchRates() {
      try {
        const res = await fetch(
          `https://v6.exchangerate-api.com/v6/5977edb0e5d8e08a863cb3b3/latest/${currency}`
        );

        if (!res.ok) throw new Error("API request failed");

        const json = await res.json();

        // Store the conversion rates object
        setData(json.conversion_rates);
      } catch (err) {
        console.error("Error fetching currency data:", err);
      }
    }

    fetchRates();
  }, [currency]);

  return data;
}
