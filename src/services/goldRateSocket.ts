import type { LiveGoldRatePayload } from '../sdui/types';

type GoldRateListener = (payload: LiveGoldRatePayload) => void;

const scriptedPrices = [
  { new_price: 'Rs.9,274 / gram', change: '+Rs.104', updated_at: '10:42 AM' },
  { new_price: 'Rs.9,320 / gram', change: '+Rs.150', updated_at: '10:45 AM' },
  { new_price: 'Rs.9,286 / gram', change: '+Rs.116', updated_at: '10:48 AM' },
];

export function subscribeToGoldRate(listener: GoldRateListener) {
  let index = 0;

  const intervalId = setInterval(() => {
    listener({
      event: 'gold_rate_updated',
      data: scriptedPrices[index % scriptedPrices.length],
    });
    index += 1;
  }, 5000);

  return () => {
    clearInterval(intervalId);
  };
}
