// Module ID: 14053
// Function ID: 14054
// Name: useMobileTenureBadgeImages
// Dependencies: [1391, 14054, 14055, 14056, 14057, 14058, 14059, 14060, 14061, 14062, 14063, 14064, 14065, 14066, 14067, 14068, 14069, 14070, 14071, 14072, 14073, 14074, 14075, 14076, 14077, 2]
// Exports: getMobileTenureBadgeImages, useMobileTenureBadgeImages

// Module 14053 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import AssetRegistryDefault from "AssetRegistry" /* 14054 */;
import _modDef14055 from "module_14055" /* 14055 */;
import _modDef14056 from "module_14056" /* 14056 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 14057 */;
import _modDef14058 from "module_14058" /* 14058 */;
import _modDef14059 from "module_14059" /* 14059 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 14060 */;
import _modDef14061 from "module_14061" /* 14061 */;
import _modDef14062 from "module_14062" /* 14062 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 14063 */;
import _modDef14064 from "module_14064" /* 14064 */;
import _modDef14065 from "module_14065" /* 14065 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 14066 */;
import _modDef14067 from "module_14067" /* 14067 */;
import _modDef14068 from "module_14068" /* 14068 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 14069 */;
import _modDef14070 from "module_14070" /* 14070 */;
import _modDef14071 from "module_14071" /* 14071 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 14072 */;
import _modDef14073 from "module_14073" /* 14073 */;
import _modDef14074 from "module_14074" /* 14074 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 14075 */;
import _modDef14076 from "module_14076" /* 14076 */;
import _modDef14077 from "module_14077" /* 14077 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: AssetRegistryDefault, medium: _modDef14055, large: _modDef14056 };
({ small: AssetRegistryDefault, medium: _modDef14055, large: _modDef14056 });
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: AssetRegistryDefault2, medium: _modDef14058, large: _modDef14059 };
({ small: AssetRegistryDefault2, medium: _modDef14058, large: _modDef14059 });
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: AssetRegistryDefault3, medium: _modDef14061, large: _modDef14062 };
({ small: AssetRegistryDefault3, medium: _modDef14061, large: _modDef14062 });
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: AssetRegistryDefault4, medium: _modDef14064, large: _modDef14065 };
({ small: AssetRegistryDefault4, medium: _modDef14064, large: _modDef14065 });
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: AssetRegistryDefault5, medium: _modDef14067, large: _modDef14068 };
({ small: AssetRegistryDefault5, medium: _modDef14067, large: _modDef14068 });
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: AssetRegistryDefault6, medium: _modDef14070, large: _modDef14071 };
({ small: AssetRegistryDefault6, medium: _modDef14070, large: _modDef14071 });
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: AssetRegistryDefault7, medium: _modDef14073, large: _modDef14074 };
({ small: AssetRegistryDefault7, medium: _modDef14073, large: _modDef14074 });
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: AssetRegistryDefault8, medium: _modDef14076, large: _modDef14077 };
({ small: AssetRegistryDefault8, medium: _modDef14076, large: _modDef14077 });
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
