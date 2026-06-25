import { createAppKit } from '@reown/appkit';
import { EthersAdapter } from '@reown/appkit-adapter-ethers';
import { mainnet, base, arbitrum, optimism, polygon } from '@reown/appkit/networks';

const projectId = import.meta.env.VITE_REOWN_PROJECT_ID;

if (!projectId) {
  throw new Error('Missing VITE_REOWN_PROJECT_ID in environment variables');
}

const metadata = {
  name: 'Secure.Fi',
  description: 'Premium Web3 Wallet Protection & Recovery Platform',
  url: typeof window !== 'undefined' ? window.location.origin : 'https://secure.fi',
  icons: ['/src/assets/images/secure_fi_logo_1782421047588.jpg'],
};

const ethersAdapter = new EthersAdapter();

export const modal = createAppKit({
  adapters: [ethersAdapter],
  networks: [mainnet, base, arbitrum, optimism, polygon],
  defaultNetwork: mainnet,
  projectId,
  metadata,
  features: {
    analytics: true,
    email: false,
    socials: false,
  },
  themeMode: 'dark',
  themeVariables: {
    '--w3m-accent': '#8b5cf6',
    '--w3m-border-radius-master': '12px',
    '--w3m-font-family': 'Inter, sans-serif',
    '--w3m-z-index': 9999,
  },
});
