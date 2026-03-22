export const metals = [
  { id: 'gold', symbol: 'XAU', name: 'Gold', purity: '24K' },
  { id: 'silver', symbol: 'XAG', name: 'Silver' },
  { id: 'platinum', symbol: 'XPT', name: 'Platinum' },
  { id: 'palladium', symbol: 'XPD', name: 'Palladium' },
] as const;

export const API_BASE_URL = 'https://api.metalpriceapi.com/v1';