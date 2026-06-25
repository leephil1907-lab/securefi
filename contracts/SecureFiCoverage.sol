// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title SecureFiCoverage
 * @notice Coverage plan subscription and claims contract for Secure.Fi
 * @dev Deployed on Base Sepolia
 */
contract SecureFiCoverage {

    // ── Types ────────────────────────────────────────────────────────────────

    enum PlanTier { None, Basic, Pro, Enterprise }
    enum ClaimStatus { Pending, Approved, Rejected }

    struct CoveragePlan {
        PlanTier tier;
        uint256 coverageAmount;   // max claimable in wei (USDC equivalent)
        uint256 startTime;
        uint256 expiryTime;
        bool active;
    }

    struct Claim {
        uint256 id;
        address claimant;
        uint256 amount;
        string reason;
        ClaimStatus status;
        uint256 timestamp;
    }

    // ── State ────────────────────────────────────────────────────────────────

    address public owner;

    // Plan prices in wei (Base Sepolia ETH)
    uint256 public constant BASIC_PRICE      = 0.001 ether;   // ~$3/mo
    uint256 public constant PRO_PRICE        = 0.003 ether;   // ~$10/mo
    uint256 public constant ENTERPRISE_PRICE = 0.009 ether;   // ~$30/mo

    // Coverage caps
    uint256 public constant BASIC_COVERAGE      = 5_000  * 1e18;
    uint256 public constant PRO_COVERAGE        = 50_000 * 1e18;
    uint256 public constant ENTERPRISE_COVERAGE = 500_000 * 1e18;

    uint256 public constant PLAN_DURATION = 30 days;

    mapping(address => CoveragePlan) public plans;
    mapping(uint256 => Claim) public claims;
    uint256 public claimCount;

    // ── Events ───────────────────────────────────────────────────────────────

    event PlanPurchased(address indexed user, PlanTier tier, uint256 expiry);
    event ClaimSubmitted(uint256 indexed claimId, address indexed claimant, uint256 amount);
    event ClaimUpdated(uint256 indexed claimId, ClaimStatus status);
    event Withdrawn(address indexed owner, uint256 amount);

    // ── Constructor ──────────────────────────────────────────────────────────

    constructor() {
        owner = msg.sender;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    // ── Coverage Plans ───────────────────────────────────────────────────────

    function purchasePlan(PlanTier tier) external payable {
        require(tier != PlanTier.None, "Invalid plan");

        uint256 price;
        uint256 coverage;

        if (tier == PlanTier.Basic) {
            price    = BASIC_PRICE;
            coverage = BASIC_COVERAGE;
        } else if (tier == PlanTier.Pro) {
            price    = PRO_PRICE;
            coverage = PRO_COVERAGE;
        } else {
            price    = ENTERPRISE_PRICE;
            coverage = ENTERPRISE_COVERAGE;
        }

        require(msg.value >= price, "Insufficient payment");

        uint256 start  = block.timestamp;
        uint256 expiry = start + PLAN_DURATION;

        // Extend if already active
        if (plans[msg.sender].active && plans[msg.sender].expiryTime > block.timestamp) {
            expiry = plans[msg.sender].expiryTime + PLAN_DURATION;
            start  = plans[msg.sender].startTime;
        }

        plans[msg.sender] = CoveragePlan({
            tier:           tier,
            coverageAmount: coverage,
            startTime:      start,
            expiryTime:     expiry,
            active:         true
        });

        // Refund excess
        if (msg.value > price) {
            payable(msg.sender).transfer(msg.value - price);
        }

        emit PlanPurchased(msg.sender, tier, expiry);
    }

    function getPlan(address user) external view returns (CoveragePlan memory) {
        return plans[user];
    }

    function isPlanActive(address user) public view returns (bool) {
        CoveragePlan memory p = plans[user];
        return p.active && p.expiryTime > block.timestamp;
    }

    // ── Claims ───────────────────────────────────────────────────────────────

    function submitClaim(uint256 amount, string calldata reason) external returns (uint256) {
        require(isPlanActive(msg.sender), "No active plan");
        require(amount > 0, "Amount must be > 0");
        require(amount <= plans[msg.sender].coverageAmount, "Exceeds coverage limit");
        require(bytes(reason).length > 0, "Reason required");

        uint256 id = ++claimCount;
        claims[id] = Claim({
            id:        id,
            claimant:  msg.sender,
            amount:    amount,
            reason:    reason,
            status:    ClaimStatus.Pending,
            timestamp: block.timestamp
        });

        emit ClaimSubmitted(id, msg.sender, amount);
        return id;
    }

    function getClaim(uint256 claimId) external view returns (Claim memory) {
        return claims[claimId];
    }

    // Get all claim IDs for a user (iterate claimCount off-chain)
    function getClaimStatus(uint256 claimId) external view returns (ClaimStatus) {
        return claims[claimId].status;
    }

    // ── Admin ────────────────────────────────────────────────────────────────

    function updateClaimStatus(uint256 claimId, ClaimStatus status) external onlyOwner {
        require(claims[claimId].id != 0, "Claim not found");
        claims[claimId].status = status;
        emit ClaimUpdated(claimId, status);
    }

    function withdraw() external onlyOwner {
        uint256 bal = address(this).balance;
        require(bal > 0, "Nothing to withdraw");
        payable(owner).transfer(bal);
        emit Withdrawn(owner, bal);
    }

    function getContractBalance() external view returns (uint256) {
        return address(this).balance;
    }
}
