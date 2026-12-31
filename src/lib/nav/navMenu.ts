export interface MenuItem {
  label: string;
  url: string;
  isExternal: boolean;
}

export interface MenuCategory {
  name: string;
  items: MenuItem[];
}

// This site's own pages. The top bar shows them from 768px up, the menu below that.
export const sitePages = [
  { label: "Home", url: "/" },
  { label: "Tokenomics", url: "/tokenomics" },
  { label: "Kitties", url: "/kitties" },
  { label: "Claim Kitty", url: "/claim" },
  { label: "Get started", url: "/start" },
  { label: "About", url: "/about" }
];

export const navMenu: MenuCategory[] = [
  {
    name: "DeFi & Trading dApps",
    items: [
      { label: "DEX", url: "https://dex.mewfinance.com/", isExternal: true },
      { label: "Trading", url: "https://trading.mewfinance.com/", isExternal: true },
      { label: "Bank", url: "https://bank.mewfinance.com/", isExternal: true },
      { label: "Lend", url: "https://lend.mewfinance.com/", isExternal: true },
      { label: "Machina", url: "https://machina.mewfinance.com/", isExternal: true }
    ]
  },
  {
    name: "NFT / P2P Trade dApps",
    items: [
      { label: "NFT Mart", url: "https://mart.mewfinance.com/", isExternal: true },
      { label: "Phygital Store", url: "https://store.mewfinance.com/", isExternal: true },
      { label: "Payments", url: "https://payment.mewfinance.com/", isExternal: true }
    ]
  },
  {
    name: "Tools",
    items: [
      { label: "Lock", url: "https://lock.mewfinance.com/", isExternal: true },
      { label: "Burn", url: "https://burn.mewfinance.com/", isExternal: true },
      { label: "Names", url: "https://names.mewfinance.com/", isExternal: true },
      { label: "Wallets", url: "https://wallets.mewfinance.com/", isExternal: true },
      { label: "Fund", url: "https://fund.mewfinance.com/", isExternal: true },
      { label: "Pump", url: "https://pump.mewfinance.com/", isExternal: true },
      { label: "NFT Bridge", url: "https://bridge.mewfinance.com/", isExternal: true },
      { label: "Ergo Tool Box", url: "https://tools.mewfinance.com/", isExternal: true },
      { label: "Cardano Tool Box", url: "https://ctools.mewfinance.com/", isExternal: true },
      { label: "Chain Gateway", url: "https://chain.mewfinance.com/", isExternal: true }
    ]
  },
  {
    name: "Seasonal",
    items: [
      { label: "Ergosanta", url: "https://santa.mewfinance.com/", isExternal: true }
    ]
  }
];

// Helper to check if a menu item is the current page
export function isCurrentPage(url: string, isExternal: boolean): boolean {
  if (typeof window === 'undefined') return false;

  if (isExternal) {
    // For external links, check if current hostname matches the URL's hostname
    try {
      const urlObj = new URL(url);
      return window.location.hostname === urlObj.hostname;
    } catch {
      return false;
    }
  } else {
    // For internal links, check pathname
    return window.location.pathname === url ||
           (url === '/' && window.location.pathname === '') ||
           (window.location.pathname === '/' && url === '/');
  }
}
