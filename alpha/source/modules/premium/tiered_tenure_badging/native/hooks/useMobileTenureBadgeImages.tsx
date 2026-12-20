// Module ID: 14272
// Function ID: 14273
// Name: useMobileTenureBadgeImages
// Dependencies: [1393, 14273, 14274, 14275, 14276, 14277, 14278, 14279, 14280, 14281, 14282, 14283, 14284, 14285, 14286, 14287, 14288, 14289, 14290, 14291, 14292, 14293, 14294, 14295, 14296, 2]
// Exports: getMobileTenureBadgeImages, useMobileTenureBadgeImages

// Module 14272 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1393 */;
import AssetRegistryDefault from "AssetRegistry" /* 14273 */;
import _modDef14274 from "module_14274" /* 14274 */;
import _modDef14275 from "module_14275" /* 14275 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 14276 */;
import _modDef14277 from "module_14277" /* 14277 */;
import _modDef14278 from "module_14278" /* 14278 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 14279 */;
import _modDef14280 from "module_14280" /* 14280 */;
import _modDef14281 from "module_14281" /* 14281 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 14282 */;
import _modDef14283 from "module_14283" /* 14283 */;
import _modDef14284 from "module_14284" /* 14284 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 14285 */;
import _modDef14286 from "module_14286" /* 14286 */;
import _modDef14287 from "module_14287" /* 14287 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 14288 */;
import _modDef14289 from "module_14289" /* 14289 */;
import _modDef14290 from "module_14290" /* 14290 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 14291 */;
import _modDef14292 from "module_14292" /* 14292 */;
import _modDef14293 from "module_14293" /* 14293 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 14294 */;
import _modDef14295 from "module_14295" /* 14295 */;
import _modDef14296 from "module_14296" /* 14296 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: AssetRegistryDefault, medium: _modDef14274, large: _modDef14275 };
({ small: AssetRegistryDefault, medium: _modDef14274, large: _modDef14275 });
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: AssetRegistryDefault2, medium: _modDef14277, large: _modDef14278 };
({ small: AssetRegistryDefault2, medium: _modDef14277, large: _modDef14278 });
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: AssetRegistryDefault3, medium: _modDef14280, large: _modDef14281 };
({ small: AssetRegistryDefault3, medium: _modDef14280, large: _modDef14281 });
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: AssetRegistryDefault4, medium: _modDef14283, large: _modDef14284 };
({ small: AssetRegistryDefault4, medium: _modDef14283, large: _modDef14284 });
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: AssetRegistryDefault5, medium: _modDef14286, large: _modDef14287 };
({ small: AssetRegistryDefault5, medium: _modDef14286, large: _modDef14287 });
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: AssetRegistryDefault6, medium: _modDef14289, large: _modDef14290 };
({ small: AssetRegistryDefault6, medium: _modDef14289, large: _modDef14290 });
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: AssetRegistryDefault7, medium: _modDef14292, large: _modDef14293 };
({ small: AssetRegistryDefault7, medium: _modDef14292, large: _modDef14293 });
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: AssetRegistryDefault8, medium: _modDef14295, large: _modDef14296 };
({ small: AssetRegistryDefault8, medium: _modDef14295, large: _modDef14296 });
const result = size.fileFinishedImporting("modules/premium/tiered_tenure_badging/native/hooks/useMobileTenureBadgeImages.tsx");

export function useMobileTenureBadgeImages(id) {
  let tmp = null;
  if (null != id) {
    tmp = obj[id];
  }
  return tmp;
}
export function getMobileTenureBadgeImages(arg0) {
  return obj[arg0];
}
