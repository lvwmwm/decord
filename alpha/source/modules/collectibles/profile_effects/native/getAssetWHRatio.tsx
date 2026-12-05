// Module ID: 8787
// Function ID: 8788
// Name: getAssetWHRatio
// Dependencies: [2]
// Exports: getAssetWHRatio

// Module 8787 (getAssetWHRatio)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/collectibles/profile_effects/native/getAssetWHRatio.tsx");

export const DEFAULT_PROFILE_EFFECT_WH_RATIO = 0.5113636363636364;
export function getAssetWHRatio(width) {
  return (width.width ?? 450) / (width.height ?? 880);
}
