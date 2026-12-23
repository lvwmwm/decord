// Module ID: 14436
// Function ID: 14437
// Name: useMobileTenureBadgeImages
// Dependencies: [1394, 14437, 14438, 14439, 14440, 14441, 14442, 14443, 14444, 14445, 14446, 14447, 14448, 14449, 14450, 14451, 14452, 14453, 14454, 14455, 14456, 14457, 14458, 14459, 14460, 2]
// Exports: getMobileTenureBadgeImages, useMobileTenureBadgeImages

// Module 14436 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1394 */;
import AssetRegistryDefault from "AssetRegistry" /* 14437 */;
import _modDef14438 from "module_14438" /* 14438 */;
import _modDef14439 from "module_14439" /* 14439 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 14440 */;
import _modDef14441 from "module_14441" /* 14441 */;
import _modDef14442 from "module_14442" /* 14442 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 14443 */;
import _modDef14444 from "module_14444" /* 14444 */;
import _modDef14445 from "module_14445" /* 14445 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 14446 */;
import _modDef14447 from "module_14447" /* 14447 */;
import _modDef14448 from "module_14448" /* 14448 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 14449 */;
import _modDef14450 from "module_14450" /* 14450 */;
import _modDef14451 from "module_14451" /* 14451 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 14452 */;
import _modDef14453 from "module_14453" /* 14453 */;
import _modDef14454 from "module_14454" /* 14454 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 14455 */;
import _modDef14456 from "module_14456" /* 14456 */;
import _modDef14457 from "module_14457" /* 14457 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 14458 */;
import _modDef14459 from "module_14459" /* 14459 */;
import _modDef14460 from "module_14460" /* 14460 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: AssetRegistryDefault, medium: _modDef14438, large: _modDef14439 };
({ small: AssetRegistryDefault, medium: _modDef14438, large: _modDef14439 });
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: AssetRegistryDefault2, medium: _modDef14441, large: _modDef14442 };
({ small: AssetRegistryDefault2, medium: _modDef14441, large: _modDef14442 });
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: AssetRegistryDefault3, medium: _modDef14444, large: _modDef14445 };
({ small: AssetRegistryDefault3, medium: _modDef14444, large: _modDef14445 });
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: AssetRegistryDefault4, medium: _modDef14447, large: _modDef14448 };
({ small: AssetRegistryDefault4, medium: _modDef14447, large: _modDef14448 });
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: AssetRegistryDefault5, medium: _modDef14450, large: _modDef14451 };
({ small: AssetRegistryDefault5, medium: _modDef14450, large: _modDef14451 });
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: AssetRegistryDefault6, medium: _modDef14453, large: _modDef14454 };
({ small: AssetRegistryDefault6, medium: _modDef14453, large: _modDef14454 });
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: AssetRegistryDefault7, medium: _modDef14456, large: _modDef14457 };
({ small: AssetRegistryDefault7, medium: _modDef14456, large: _modDef14457 });
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: AssetRegistryDefault8, medium: _modDef14459, large: _modDef14460 };
({ small: AssetRegistryDefault8, medium: _modDef14459, large: _modDef14460 });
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
