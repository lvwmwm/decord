// Module ID: 14054
// Function ID: 14055
// Name: useMobileTenureBadgeImages
// Dependencies: [1391, 14055, 14056, 14057, 14058, 14059, 14060, 14061, 14062, 14063, 14064, 14065, 14066, 14067, 14068, 14069, 14070, 14071, 14072, 14073, 14074, 14075, 14076, 14077, 14078, 2]
// Exports: getMobileTenureBadgeImages, useMobileTenureBadgeImages

// Module 14054 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import AssetRegistryDefault from "AssetRegistry" /* 14055 */;
import _modDef14056 from "module_14056" /* 14056 */;
import _modDef14057 from "module_14057" /* 14057 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 14058 */;
import _modDef14059 from "module_14059" /* 14059 */;
import _modDef14060 from "module_14060" /* 14060 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 14061 */;
import _modDef14062 from "module_14062" /* 14062 */;
import _modDef14063 from "module_14063" /* 14063 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 14064 */;
import _modDef14065 from "module_14065" /* 14065 */;
import _modDef14066 from "module_14066" /* 14066 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 14067 */;
import _modDef14068 from "module_14068" /* 14068 */;
import _modDef14069 from "module_14069" /* 14069 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 14070 */;
import _modDef14071 from "module_14071" /* 14071 */;
import _modDef14072 from "module_14072" /* 14072 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 14073 */;
import _modDef14074 from "module_14074" /* 14074 */;
import _modDef14075 from "module_14075" /* 14075 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 14076 */;
import _modDef14077 from "module_14077" /* 14077 */;
import _modDef14078 from "module_14078" /* 14078 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: AssetRegistryDefault, medium: _modDef14056, large: _modDef14057 };
({ small: AssetRegistryDefault, medium: _modDef14056, large: _modDef14057 });
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: AssetRegistryDefault2, medium: _modDef14059, large: _modDef14060 };
({ small: AssetRegistryDefault2, medium: _modDef14059, large: _modDef14060 });
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: AssetRegistryDefault3, medium: _modDef14062, large: _modDef14063 };
({ small: AssetRegistryDefault3, medium: _modDef14062, large: _modDef14063 });
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: AssetRegistryDefault4, medium: _modDef14065, large: _modDef14066 };
({ small: AssetRegistryDefault4, medium: _modDef14065, large: _modDef14066 });
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: AssetRegistryDefault5, medium: _modDef14068, large: _modDef14069 };
({ small: AssetRegistryDefault5, medium: _modDef14068, large: _modDef14069 });
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: AssetRegistryDefault6, medium: _modDef14071, large: _modDef14072 };
({ small: AssetRegistryDefault6, medium: _modDef14071, large: _modDef14072 });
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: AssetRegistryDefault7, medium: _modDef14074, large: _modDef14075 };
({ small: AssetRegistryDefault7, medium: _modDef14074, large: _modDef14075 });
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: AssetRegistryDefault8, medium: _modDef14077, large: _modDef14078 };
({ small: AssetRegistryDefault8, medium: _modDef14077, large: _modDef14078 });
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
