// Module ID: 14531
// Function ID: 14532
// Name: useMobileTenureBadgeImages
// Dependencies: [1394, 14532, 14533, 14534, 14535, 14536, 14537, 14538, 14539, 14540, 14541, 14542, 14543, 14544, 14545, 14546, 14547, 14548, 14549, 14550, 14551, 14552, 14553, 14554, 14555, 2]
// Exports: getMobileTenureBadgeImages, useMobileTenureBadgeImages

// Module 14531 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1394 */;
import AssetRegistryDefault from "AssetRegistry" /* 14532 */;
import _modDef14533 from "module_14533" /* 14533 */;
import _modDef14534 from "module_14534" /* 14534 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 14535 */;
import _modDef14536 from "module_14536" /* 14536 */;
import _modDef14537 from "module_14537" /* 14537 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 14538 */;
import _modDef14539 from "module_14539" /* 14539 */;
import _modDef14540 from "module_14540" /* 14540 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 14541 */;
import _modDef14542 from "module_14542" /* 14542 */;
import _modDef14543 from "module_14543" /* 14543 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 14544 */;
import _modDef14545 from "module_14545" /* 14545 */;
import _modDef14546 from "module_14546" /* 14546 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 14547 */;
import _modDef14548 from "module_14548" /* 14548 */;
import _modDef14549 from "module_14549" /* 14549 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 14550 */;
import _modDef14551 from "module_14551" /* 14551 */;
import _modDef14552 from "module_14552" /* 14552 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 14553 */;
import _modDef14554 from "module_14554" /* 14554 */;
import _modDef14555 from "module_14555" /* 14555 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: AssetRegistryDefault, medium: _modDef14533, large: _modDef14534 };
({ small: AssetRegistryDefault, medium: _modDef14533, large: _modDef14534 });
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: AssetRegistryDefault2, medium: _modDef14536, large: _modDef14537 };
({ small: AssetRegistryDefault2, medium: _modDef14536, large: _modDef14537 });
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: AssetRegistryDefault3, medium: _modDef14539, large: _modDef14540 };
({ small: AssetRegistryDefault3, medium: _modDef14539, large: _modDef14540 });
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: AssetRegistryDefault4, medium: _modDef14542, large: _modDef14543 };
({ small: AssetRegistryDefault4, medium: _modDef14542, large: _modDef14543 });
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: AssetRegistryDefault5, medium: _modDef14545, large: _modDef14546 };
({ small: AssetRegistryDefault5, medium: _modDef14545, large: _modDef14546 });
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: AssetRegistryDefault6, medium: _modDef14548, large: _modDef14549 };
({ small: AssetRegistryDefault6, medium: _modDef14548, large: _modDef14549 });
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: AssetRegistryDefault7, medium: _modDef14551, large: _modDef14552 };
({ small: AssetRegistryDefault7, medium: _modDef14551, large: _modDef14552 });
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: AssetRegistryDefault8, medium: _modDef14554, large: _modDef14555 };
({ small: AssetRegistryDefault8, medium: _modDef14554, large: _modDef14555 });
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
