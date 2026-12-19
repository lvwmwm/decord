// Module ID: 14271
// Function ID: 14272
// Name: useMobileTenureBadgeImages
// Dependencies: [1393, 14272, 14273, 14274, 14275, 14276, 14277, 14278, 14279, 14280, 14281, 14282, 14283, 14284, 14285, 14286, 14287, 14288, 14289, 14290, 14291, 14292, 14293, 14294, 14295, 2]
// Exports: getMobileTenureBadgeImages, useMobileTenureBadgeImages

// Module 14271 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1393 */;
import AssetRegistryDefault from "AssetRegistry" /* 14272 */;
import _modDef14273 from "module_14273" /* 14273 */;
import _modDef14274 from "module_14274" /* 14274 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 14275 */;
import _modDef14276 from "module_14276" /* 14276 */;
import _modDef14277 from "module_14277" /* 14277 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 14278 */;
import _modDef14279 from "module_14279" /* 14279 */;
import _modDef14280 from "module_14280" /* 14280 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 14281 */;
import _modDef14282 from "module_14282" /* 14282 */;
import _modDef14283 from "module_14283" /* 14283 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 14284 */;
import _modDef14285 from "module_14285" /* 14285 */;
import _modDef14286 from "module_14286" /* 14286 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 14287 */;
import _modDef14288 from "module_14288" /* 14288 */;
import _modDef14289 from "module_14289" /* 14289 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 14290 */;
import _modDef14291 from "module_14291" /* 14291 */;
import _modDef14292 from "module_14292" /* 14292 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 14293 */;
import _modDef14294 from "module_14294" /* 14294 */;
import _modDef14295 from "module_14295" /* 14295 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: AssetRegistryDefault, medium: _modDef14273, large: _modDef14274 };
({ small: AssetRegistryDefault, medium: _modDef14273, large: _modDef14274 });
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: AssetRegistryDefault2, medium: _modDef14276, large: _modDef14277 };
({ small: AssetRegistryDefault2, medium: _modDef14276, large: _modDef14277 });
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: AssetRegistryDefault3, medium: _modDef14279, large: _modDef14280 };
({ small: AssetRegistryDefault3, medium: _modDef14279, large: _modDef14280 });
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: AssetRegistryDefault4, medium: _modDef14282, large: _modDef14283 };
({ small: AssetRegistryDefault4, medium: _modDef14282, large: _modDef14283 });
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: AssetRegistryDefault5, medium: _modDef14285, large: _modDef14286 };
({ small: AssetRegistryDefault5, medium: _modDef14285, large: _modDef14286 });
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: AssetRegistryDefault6, medium: _modDef14288, large: _modDef14289 };
({ small: AssetRegistryDefault6, medium: _modDef14288, large: _modDef14289 });
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: AssetRegistryDefault7, medium: _modDef14291, large: _modDef14292 };
({ small: AssetRegistryDefault7, medium: _modDef14291, large: _modDef14292 });
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: AssetRegistryDefault8, medium: _modDef14294, large: _modDef14295 };
({ small: AssetRegistryDefault8, medium: _modDef14294, large: _modDef14295 });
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
