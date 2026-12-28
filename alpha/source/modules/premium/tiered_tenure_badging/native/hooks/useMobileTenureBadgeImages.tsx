// Module ID: 14449
// Function ID: 14450
// Name: useMobileTenureBadgeImages
// Dependencies: [1394, 14450, 14451, 14452, 14453, 14454, 14455, 14456, 14457, 14458, 14459, 14460, 14461, 14462, 14463, 14464, 14465, 14466, 14467, 14468, 14469, 14470, 14471, 14472, 14473, 2]
// Exports: getMobileTenureBadgeImages, useMobileTenureBadgeImages

// Module 14449 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1394 */;
import AssetRegistryDefault from "AssetRegistry" /* 14450 */;
import _modDef14451 from "module_14451" /* 14451 */;
import _modDef14452 from "module_14452" /* 14452 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 14453 */;
import _modDef14454 from "module_14454" /* 14454 */;
import _modDef14455 from "module_14455" /* 14455 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 14456 */;
import _modDef14457 from "module_14457" /* 14457 */;
import _modDef14458 from "module_14458" /* 14458 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 14459 */;
import _modDef14460 from "module_14460" /* 14460 */;
import _modDef14461 from "module_14461" /* 14461 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 14462 */;
import _modDef14463 from "module_14463" /* 14463 */;
import _modDef14464 from "module_14464" /* 14464 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 14465 */;
import _modDef14466 from "module_14466" /* 14466 */;
import _modDef14467 from "module_14467" /* 14467 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 14468 */;
import _modDef14469 from "module_14469" /* 14469 */;
import _modDef14470 from "module_14470" /* 14470 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 14471 */;
import _modDef14472 from "module_14472" /* 14472 */;
import _modDef14473 from "module_14473" /* 14473 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: AssetRegistryDefault, medium: _modDef14451, large: _modDef14452 };
({ small: AssetRegistryDefault, medium: _modDef14451, large: _modDef14452 });
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: AssetRegistryDefault2, medium: _modDef14454, large: _modDef14455 };
({ small: AssetRegistryDefault2, medium: _modDef14454, large: _modDef14455 });
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: AssetRegistryDefault3, medium: _modDef14457, large: _modDef14458 };
({ small: AssetRegistryDefault3, medium: _modDef14457, large: _modDef14458 });
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: AssetRegistryDefault4, medium: _modDef14460, large: _modDef14461 };
({ small: AssetRegistryDefault4, medium: _modDef14460, large: _modDef14461 });
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: AssetRegistryDefault5, medium: _modDef14463, large: _modDef14464 };
({ small: AssetRegistryDefault5, medium: _modDef14463, large: _modDef14464 });
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: AssetRegistryDefault6, medium: _modDef14466, large: _modDef14467 };
({ small: AssetRegistryDefault6, medium: _modDef14466, large: _modDef14467 });
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: AssetRegistryDefault7, medium: _modDef14469, large: _modDef14470 };
({ small: AssetRegistryDefault7, medium: _modDef14469, large: _modDef14470 });
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: AssetRegistryDefault8, medium: _modDef14472, large: _modDef14473 };
({ small: AssetRegistryDefault8, medium: _modDef14472, large: _modDef14473 });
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
