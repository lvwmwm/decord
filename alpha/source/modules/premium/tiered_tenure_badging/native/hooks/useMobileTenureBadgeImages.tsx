// Module ID: 14513
// Function ID: 14514
// Name: useMobileTenureBadgeImages
// Dependencies: [1394, 14514, 14515, 14516, 14517, 14518, 14519, 14520, 14521, 14522, 14523, 14524, 14525, 14526, 14527, 14528, 14529, 14530, 14531, 14532, 14533, 14534, 14535, 14536, 14537, 2]
// Exports: getMobileTenureBadgeImages, useMobileTenureBadgeImages

// Module 14513 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1394 */;
import AssetRegistryDefault from "AssetRegistry" /* 14514 */;
import _modDef14515 from "module_14515" /* 14515 */;
import _modDef14516 from "module_14516" /* 14516 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 14517 */;
import _modDef14518 from "module_14518" /* 14518 */;
import _modDef14519 from "module_14519" /* 14519 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 14520 */;
import _modDef14521 from "module_14521" /* 14521 */;
import _modDef14522 from "module_14522" /* 14522 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 14523 */;
import _modDef14524 from "module_14524" /* 14524 */;
import _modDef14525 from "module_14525" /* 14525 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 14526 */;
import _modDef14527 from "module_14527" /* 14527 */;
import _modDef14528 from "module_14528" /* 14528 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 14529 */;
import _modDef14530 from "module_14530" /* 14530 */;
import _modDef14531 from "module_14531" /* 14531 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 14532 */;
import _modDef14533 from "module_14533" /* 14533 */;
import _modDef14534 from "module_14534" /* 14534 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 14535 */;
import _modDef14536 from "module_14536" /* 14536 */;
import _modDef14537 from "module_14537" /* 14537 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: AssetRegistryDefault, medium: _modDef14515, large: _modDef14516 };
({ small: AssetRegistryDefault, medium: _modDef14515, large: _modDef14516 });
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: AssetRegistryDefault2, medium: _modDef14518, large: _modDef14519 };
({ small: AssetRegistryDefault2, medium: _modDef14518, large: _modDef14519 });
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: AssetRegistryDefault3, medium: _modDef14521, large: _modDef14522 };
({ small: AssetRegistryDefault3, medium: _modDef14521, large: _modDef14522 });
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: AssetRegistryDefault4, medium: _modDef14524, large: _modDef14525 };
({ small: AssetRegistryDefault4, medium: _modDef14524, large: _modDef14525 });
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: AssetRegistryDefault5, medium: _modDef14527, large: _modDef14528 };
({ small: AssetRegistryDefault5, medium: _modDef14527, large: _modDef14528 });
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: AssetRegistryDefault6, medium: _modDef14530, large: _modDef14531 };
({ small: AssetRegistryDefault6, medium: _modDef14530, large: _modDef14531 });
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: AssetRegistryDefault7, medium: _modDef14533, large: _modDef14534 };
({ small: AssetRegistryDefault7, medium: _modDef14533, large: _modDef14534 });
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: AssetRegistryDefault8, medium: _modDef14536, large: _modDef14537 };
({ small: AssetRegistryDefault8, medium: _modDef14536, large: _modDef14537 });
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
