// Module ID: 14434
// Function ID: 14435
// Name: useMobileTenureBadgeImages
// Dependencies: [1394, 14435, 14436, 14437, 14438, 14439, 14440, 14441, 14442, 14443, 14444, 14445, 14446, 14447, 14448, 14449, 14450, 14451, 14452, 14453, 14454, 14455, 14456, 14457, 14458, 2]
// Exports: getMobileTenureBadgeImages, useMobileTenureBadgeImages

// Module 14434 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1394 */;
import AssetRegistryDefault from "AssetRegistry" /* 14435 */;
import _modDef14436 from "module_14436" /* 14436 */;
import _modDef14437 from "module_14437" /* 14437 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 14438 */;
import _modDef14439 from "module_14439" /* 14439 */;
import _modDef14440 from "module_14440" /* 14440 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 14441 */;
import _modDef14442 from "module_14442" /* 14442 */;
import _modDef14443 from "module_14443" /* 14443 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 14444 */;
import _modDef14445 from "module_14445" /* 14445 */;
import _modDef14446 from "module_14446" /* 14446 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 14447 */;
import _modDef14448 from "module_14448" /* 14448 */;
import _modDef14449 from "module_14449" /* 14449 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 14450 */;
import _modDef14451 from "module_14451" /* 14451 */;
import _modDef14452 from "module_14452" /* 14452 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 14453 */;
import _modDef14454 from "module_14454" /* 14454 */;
import _modDef14455 from "module_14455" /* 14455 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 14456 */;
import _modDef14457 from "module_14457" /* 14457 */;
import _modDef14458 from "module_14458" /* 14458 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: AssetRegistryDefault, medium: _modDef14436, large: _modDef14437 };
({ small: AssetRegistryDefault, medium: _modDef14436, large: _modDef14437 });
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: AssetRegistryDefault2, medium: _modDef14439, large: _modDef14440 };
({ small: AssetRegistryDefault2, medium: _modDef14439, large: _modDef14440 });
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: AssetRegistryDefault3, medium: _modDef14442, large: _modDef14443 };
({ small: AssetRegistryDefault3, medium: _modDef14442, large: _modDef14443 });
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: AssetRegistryDefault4, medium: _modDef14445, large: _modDef14446 };
({ small: AssetRegistryDefault4, medium: _modDef14445, large: _modDef14446 });
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: AssetRegistryDefault5, medium: _modDef14448, large: _modDef14449 };
({ small: AssetRegistryDefault5, medium: _modDef14448, large: _modDef14449 });
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: AssetRegistryDefault6, medium: _modDef14451, large: _modDef14452 };
({ small: AssetRegistryDefault6, medium: _modDef14451, large: _modDef14452 });
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: AssetRegistryDefault7, medium: _modDef14454, large: _modDef14455 };
({ small: AssetRegistryDefault7, medium: _modDef14454, large: _modDef14455 });
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: AssetRegistryDefault8, medium: _modDef14457, large: _modDef14458 };
({ small: AssetRegistryDefault8, medium: _modDef14457, large: _modDef14458 });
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
