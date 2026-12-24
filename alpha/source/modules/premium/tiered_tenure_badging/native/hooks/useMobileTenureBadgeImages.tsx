// Module ID: 14445
// Function ID: 14446
// Name: useMobileTenureBadgeImages
// Dependencies: [1394, 14446, 14447, 14448, 14449, 14450, 14451, 14452, 14453, 14454, 14455, 14456, 14457, 14458, 14459, 14460, 14461, 14462, 14463, 14464, 14465, 14466, 14467, 14468, 14469, 2]
// Exports: getMobileTenureBadgeImages, useMobileTenureBadgeImages

// Module 14445 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1394 */;
import AssetRegistryDefault from "AssetRegistry" /* 14446 */;
import _modDef14447 from "module_14447" /* 14447 */;
import _modDef14448 from "module_14448" /* 14448 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 14449 */;
import _modDef14450 from "module_14450" /* 14450 */;
import _modDef14451 from "module_14451" /* 14451 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 14452 */;
import _modDef14453 from "module_14453" /* 14453 */;
import _modDef14454 from "module_14454" /* 14454 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 14455 */;
import _modDef14456 from "module_14456" /* 14456 */;
import _modDef14457 from "module_14457" /* 14457 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 14458 */;
import _modDef14459 from "module_14459" /* 14459 */;
import _modDef14460 from "module_14460" /* 14460 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 14461 */;
import _modDef14462 from "module_14462" /* 14462 */;
import _modDef14463 from "module_14463" /* 14463 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 14464 */;
import _modDef14465 from "module_14465" /* 14465 */;
import _modDef14466 from "module_14466" /* 14466 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 14467 */;
import _modDef14468 from "module_14468" /* 14468 */;
import _modDef14469 from "module_14469" /* 14469 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: AssetRegistryDefault, medium: _modDef14447, large: _modDef14448 };
({ small: AssetRegistryDefault, medium: _modDef14447, large: _modDef14448 });
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: AssetRegistryDefault2, medium: _modDef14450, large: _modDef14451 };
({ small: AssetRegistryDefault2, medium: _modDef14450, large: _modDef14451 });
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: AssetRegistryDefault3, medium: _modDef14453, large: _modDef14454 };
({ small: AssetRegistryDefault3, medium: _modDef14453, large: _modDef14454 });
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: AssetRegistryDefault4, medium: _modDef14456, large: _modDef14457 };
({ small: AssetRegistryDefault4, medium: _modDef14456, large: _modDef14457 });
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: AssetRegistryDefault5, medium: _modDef14459, large: _modDef14460 };
({ small: AssetRegistryDefault5, medium: _modDef14459, large: _modDef14460 });
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: AssetRegistryDefault6, medium: _modDef14462, large: _modDef14463 };
({ small: AssetRegistryDefault6, medium: _modDef14462, large: _modDef14463 });
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: AssetRegistryDefault7, medium: _modDef14465, large: _modDef14466 };
({ small: AssetRegistryDefault7, medium: _modDef14465, large: _modDef14466 });
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: AssetRegistryDefault8, medium: _modDef14468, large: _modDef14469 };
({ small: AssetRegistryDefault8, medium: _modDef14468, large: _modDef14469 });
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
