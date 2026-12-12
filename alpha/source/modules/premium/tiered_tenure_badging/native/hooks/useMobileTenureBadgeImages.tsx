// Module ID: 14048
// Function ID: 14049
// Name: useMobileTenureBadgeImages
// Dependencies: [1391, 14049, 14050, 14051, 14052, 14053, 14054, 14055, 14056, 14057, 14058, 14059, 14060, 14061, 14062, 14063, 14064, 14065, 14066, 14067, 14068, 14069, 14070, 14071, 14072, 2]
// Exports: getMobileTenureBadgeImages, useMobileTenureBadgeImages

// Module 14048 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import AssetRegistryDefault from "AssetRegistry" /* 14049 */;
import _modDef14050 from "module_14050" /* 14050 */;
import _modDef14051 from "module_14051" /* 14051 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 14052 */;
import _modDef14053 from "module_14053" /* 14053 */;
import _modDef14054 from "module_14054" /* 14054 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 14055 */;
import _modDef14056 from "module_14056" /* 14056 */;
import _modDef14057 from "module_14057" /* 14057 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 14058 */;
import _modDef14059 from "module_14059" /* 14059 */;
import _modDef14060 from "module_14060" /* 14060 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 14061 */;
import _modDef14062 from "module_14062" /* 14062 */;
import _modDef14063 from "module_14063" /* 14063 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 14064 */;
import _modDef14065 from "module_14065" /* 14065 */;
import _modDef14066 from "module_14066" /* 14066 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 14067 */;
import _modDef14068 from "module_14068" /* 14068 */;
import _modDef14069 from "module_14069" /* 14069 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 14070 */;
import _modDef14071 from "module_14071" /* 14071 */;
import _modDef14072 from "module_14072" /* 14072 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: AssetRegistryDefault, medium: _modDef14050, large: _modDef14051 };
({ small: AssetRegistryDefault, medium: _modDef14050, large: _modDef14051 });
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: AssetRegistryDefault2, medium: _modDef14053, large: _modDef14054 };
({ small: AssetRegistryDefault2, medium: _modDef14053, large: _modDef14054 });
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: AssetRegistryDefault3, medium: _modDef14056, large: _modDef14057 };
({ small: AssetRegistryDefault3, medium: _modDef14056, large: _modDef14057 });
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: AssetRegistryDefault4, medium: _modDef14059, large: _modDef14060 };
({ small: AssetRegistryDefault4, medium: _modDef14059, large: _modDef14060 });
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: AssetRegistryDefault5, medium: _modDef14062, large: _modDef14063 };
({ small: AssetRegistryDefault5, medium: _modDef14062, large: _modDef14063 });
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: AssetRegistryDefault6, medium: _modDef14065, large: _modDef14066 };
({ small: AssetRegistryDefault6, medium: _modDef14065, large: _modDef14066 });
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: AssetRegistryDefault7, medium: _modDef14068, large: _modDef14069 };
({ small: AssetRegistryDefault7, medium: _modDef14068, large: _modDef14069 });
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: AssetRegistryDefault8, medium: _modDef14071, large: _modDef14072 };
({ small: AssetRegistryDefault8, medium: _modDef14071, large: _modDef14072 });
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
