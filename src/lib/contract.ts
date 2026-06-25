import { Contract, BrowserProvider, formatEther } from 'ethers';

export const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS || '';

export const CONTRACT_ABI = [
  // Plan functions
  "function purchasePlan(uint8 tier) external payable",
  "function getPlan(address user) external view returns (tuple(uint8 tier, uint256 coverageAmount, uint256 startTime, uint256 expiryTime, bool active))",
  "function isPlanActive(address user) external view returns (bool)",
  // Claim functions
  "function submitClaim(uint256 amount, string calldata reason) external returns (uint256)",
  "function getClaim(uint256 claimId) external view returns (tuple(uint256 id, address claimant, uint256 amount, string reason, uint8 status, uint256 timestamp))",
  "function claimCount() external view returns (uint256)",
  // Events
  "event PlanPurchased(address indexed user, uint8 tier, uint256 expiry)",
  "event ClaimSubmitted(uint256 indexed claimId, address indexed claimant, uint256 amount)",
];

export const PLAN_PRICES: Record<number, string> = {
  1: '0.001', // Basic
  2: '0.003', // Pro
  3: '0.009', // Enterprise
};

export const PLAN_NAMES: Record<number, string> = {
  0: 'None',
  1: 'Basic',
  2: 'Pro',
  3: 'Enterprise',
};

export const PLAN_COVERAGE: Record<number, string> = {
  1: '$5,000',
  2: '$50,000',
  3: '$500,000',
};

export async function getContract(withSigner = false) {
  if (!window.ethereum) throw new Error('No wallet detected');
  const provider = new BrowserProvider(window.ethereum);
  if (withSigner) {
    const signer = await provider.getSigner();
    return new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
  }
  return new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);
}

export async function fetchUserPlan(address: string) {
  try {
    const contract = await getContract();
    const plan = await contract.getPlan(address);
    return {
      tier: Number(plan.tier),
      coverageAmount: plan.coverageAmount.toString(),
      startTime: Number(plan.startTime),
      expiryTime: Number(plan.expiryTime),
      active: plan.active,
      isActive: plan.active && Number(plan.expiryTime) > Math.floor(Date.now() / 1000),
    };
  } catch {
    return null;
  }
}

export async function fetchUserClaims(address: string) {
  try {
    const contract = await getContract();
    const totalClaims = Number(await contract.claimCount());
    const userClaims = [];
    for (let i = 1; i <= totalClaims; i++) {
      const claim = await contract.getClaim(i);
      if (claim.claimant.toLowerCase() === address.toLowerCase()) {
        userClaims.push({
          id: Number(claim.id),
          amount: claim.amount.toString(),
          reason: claim.reason,
          status: Number(claim.status), // 0=Pending, 1=Approved, 2=Rejected
          timestamp: Number(claim.timestamp),
        });
      }
    }
    return userClaims;
  } catch {
    return [];
  }
}

export async function purchasePlan(tier: 1 | 2 | 3) {
  const contract = await getContract(true);
  const { parseEther } = await import('ethers');
  const price = parseEther(PLAN_PRICES[tier]);
  const tx = await contract.purchasePlan(tier, { value: price });
  return tx.wait();
}

export async function submitClaim(amountUSDC: string, reason: string) {
  const contract = await getContract(true);
  const { parseEther } = await import('ethers');
  const amount = parseEther(amountUSDC);
  const tx = await contract.submitClaim(amount, reason);
  return tx.wait();
}
