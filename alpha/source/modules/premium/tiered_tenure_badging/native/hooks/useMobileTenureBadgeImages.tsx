// Module ID: 14203
// Function ID: 14204
// Name: useMobileTenureBadgeImages
// Dependencies: [1393, 14204, 14205, 14206, 14207, 14208, 14209, 14210, 14211, 14212, 14213, 14214, 14215, 14216, 14217, 14218, 14219, 14220, 14221, 14222, 14223, 14224, 14225, 14226, 14227, 2]
// Exports: getMobileTenureBadgeImages, useMobileTenureBadgeImages

// Module 14203 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1393 */;
import AssetRegistryDefault from "AssetRegistry" /* 14204 */;
import _modDef14205 from "module_14205" /* 14205 */;
import _modDef14206 from "module_14206" /* 14206 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 14207 */;
import _modDef14208 from "module_14208" /* 14208 */;
import _modDef14209 from "module_14209" /* 14209 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 14210 */;
import _modDef14211 from "module_14211" /* 14211 */;
import _modDef14212 from "module_14212" /* 14212 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 14213 */;
import _modDef14214 from "module_14214" /* 14214 */;
import _modDef14215 from "module_14215" /* 14215 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 14216 */;
import _modDef14217 from "module_14217" /* 14217 */;
import _modDef14218 from "module_14218" /* 14218 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 14219 */;
import _modDef14220 from "module_14220" /* 14220 */;
import _modDef14221 from "module_14221" /* 14221 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 14222 */;
import _modDef14223 from "module_14223" /* 14223 */;
import _modDef14224 from "module_14224" /* 14224 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 14225 */;
import _modDef14226 from "module_14226" /* 14226 */;
import _modDef14227 from "module_14227" /* 14227 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: AssetRegistryDefault, medium: _modDef14205, large: _modDef14206 };
({ small: AssetRegistryDefault, medium: _modDef14205, large: _modDef14206 });
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: AssetRegistryDefault2, medium: _modDef14208, large: _modDef14209 };
({ small: AssetRegistryDefault2, medium: _modDef14208, large: _modDef14209 });
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: AssetRegistryDefault3, medium: _modDef14211, large: _modDef14212 };
({ small: AssetRegistryDefault3, medium: _modDef14211, large: _modDef14212 });
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: AssetRegistryDefault4, medium: _modDef14214, large: _modDef14215 };
({ small: AssetRegistryDefault4, medium: _modDef14214, large: _modDef14215 });
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: AssetRegistryDefault5, medium: _modDef14217, large: _modDef14218 };
({ small: AssetRegistryDefault5, medium: _modDef14217, large: _modDef14218 });
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: AssetRegistryDefault6, medium: _modDef14220, large: _modDef14221 };
({ small: AssetRegistryDefault6, medium: _modDef14220, large: _modDef14221 });
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: AssetRegistryDefault7, medium: _modDef14223, large: _modDef14224 };
({ small: AssetRegistryDefault7, medium: _modDef14223, large: _modDef14224 });
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: AssetRegistryDefault8, medium: _modDef14226, large: _modDef14227 };
({ small: AssetRegistryDefault8, medium: _modDef14226, large: _modDef14227 });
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
