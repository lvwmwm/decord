// Module ID: 14317
// Function ID: 14318
// Name: useMobileTenureBadgeImages
// Dependencies: [1393, 14318, 14319, 14320, 14321, 14322, 14323, 14324, 14325, 14326, 14327, 14328, 14329, 14330, 14331, 14332, 14333, 14334, 14335, 14336, 14337, 14338, 14339, 14340, 14341, 2]
// Exports: getMobileTenureBadgeImages, useMobileTenureBadgeImages

// Module 14317 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1393 */;
import AssetRegistryDefault from "AssetRegistry" /* 14318 */;
import _modDef14319 from "module_14319" /* 14319 */;
import _modDef14320 from "module_14320" /* 14320 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 14321 */;
import _modDef14322 from "module_14322" /* 14322 */;
import _modDef14323 from "module_14323" /* 14323 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 14324 */;
import _modDef14325 from "module_14325" /* 14325 */;
import _modDef14326 from "module_14326" /* 14326 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 14327 */;
import _modDef14328 from "module_14328" /* 14328 */;
import _modDef14329 from "module_14329" /* 14329 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 14330 */;
import _modDef14331 from "module_14331" /* 14331 */;
import _modDef14332 from "module_14332" /* 14332 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 14333 */;
import _modDef14334 from "module_14334" /* 14334 */;
import _modDef14335 from "module_14335" /* 14335 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 14336 */;
import _modDef14337 from "module_14337" /* 14337 */;
import _modDef14338 from "module_14338" /* 14338 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 14339 */;
import _modDef14340 from "module_14340" /* 14340 */;
import _modDef14341 from "module_14341" /* 14341 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: AssetRegistryDefault, medium: _modDef14319, large: _modDef14320 };
({ small: AssetRegistryDefault, medium: _modDef14319, large: _modDef14320 });
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: AssetRegistryDefault2, medium: _modDef14322, large: _modDef14323 };
({ small: AssetRegistryDefault2, medium: _modDef14322, large: _modDef14323 });
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: AssetRegistryDefault3, medium: _modDef14325, large: _modDef14326 };
({ small: AssetRegistryDefault3, medium: _modDef14325, large: _modDef14326 });
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: AssetRegistryDefault4, medium: _modDef14328, large: _modDef14329 };
({ small: AssetRegistryDefault4, medium: _modDef14328, large: _modDef14329 });
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: AssetRegistryDefault5, medium: _modDef14331, large: _modDef14332 };
({ small: AssetRegistryDefault5, medium: _modDef14331, large: _modDef14332 });
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: AssetRegistryDefault6, medium: _modDef14334, large: _modDef14335 };
({ small: AssetRegistryDefault6, medium: _modDef14334, large: _modDef14335 });
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: AssetRegistryDefault7, medium: _modDef14337, large: _modDef14338 };
({ small: AssetRegistryDefault7, medium: _modDef14337, large: _modDef14338 });
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: AssetRegistryDefault8, medium: _modDef14340, large: _modDef14341 };
({ small: AssetRegistryDefault8, medium: _modDef14340, large: _modDef14341 });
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
