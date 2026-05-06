export type Tier = 'free' | 'seeker' | 'initiate' | 'oracle';

const TIER_LEVEL: Record<Tier, number> = {
  free: 0,
  seeker: 1,
  initiate: 2,
  oracle: 3,
};

export function canAccessTier(userTier: Tier, requiredTier: Tier): boolean {
  return TIER_LEVEL[userTier] >= TIER_LEVEL[requiredTier];
}
