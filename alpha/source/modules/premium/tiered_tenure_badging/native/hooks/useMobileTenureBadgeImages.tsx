// Module ID: 14172
// Function ID: 14173
// Name: useMobileTenureBadgeImages
// Dependencies: [1393, 14173, 14174, 14175, 14176, 14177, 14178, 14179, 14180, 14181, 14182, 14183, 14184, 14185, 14186, 14187, 14188, 14189, 14190, 14191, 14192, 14193, 14194, 14195, 14196, 2]
// Exports: getMobileTenureBadgeImages, useMobileTenureBadgeImages

// Module 14172 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1393 */;
import AssetRegistryDefault from "AssetRegistry" /* 14173 */;
import _modDef14174 from "module_14174" /* 14174 */;
import _modDef14175 from "module_14175" /* 14175 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 14176 */;
import _modDef14177 from "module_14177" /* 14177 */;
import _modDef14178 from "module_14178" /* 14178 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 14179 */;
import _modDef14180 from "module_14180" /* 14180 */;
import _modDef14181 from "module_14181" /* 14181 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 14182 */;
import _modDef14183 from "module_14183" /* 14183 */;
import _modDef14184 from "module_14184" /* 14184 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 14185 */;
import _modDef14186 from "module_14186" /* 14186 */;
import _modDef14187 from "module_14187" /* 14187 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 14188 */;
import _modDef14189 from "module_14189" /* 14189 */;
import _modDef14190 from "module_14190" /* 14190 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 14191 */;
import _modDef14192 from "module_14192" /* 14192 */;
import _modDef14193 from "module_14193" /* 14193 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 14194 */;
import _modDef14195 from "module_14195" /* 14195 */;
import _modDef14196 from "module_14196" /* 14196 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: AssetRegistryDefault, medium: _modDef14174, large: _modDef14175 };
({ small: AssetRegistryDefault, medium: _modDef14174, large: _modDef14175 });
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: AssetRegistryDefault2, medium: _modDef14177, large: _modDef14178 };
({ small: AssetRegistryDefault2, medium: _modDef14177, large: _modDef14178 });
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: AssetRegistryDefault3, medium: _modDef14180, large: _modDef14181 };
({ small: AssetRegistryDefault3, medium: _modDef14180, large: _modDef14181 });
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: AssetRegistryDefault4, medium: _modDef14183, large: _modDef14184 };
({ small: AssetRegistryDefault4, medium: _modDef14183, large: _modDef14184 });
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: AssetRegistryDefault5, medium: _modDef14186, large: _modDef14187 };
({ small: AssetRegistryDefault5, medium: _modDef14186, large: _modDef14187 });
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: AssetRegistryDefault6, medium: _modDef14189, large: _modDef14190 };
({ small: AssetRegistryDefault6, medium: _modDef14189, large: _modDef14190 });
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: AssetRegistryDefault7, medium: _modDef14192, large: _modDef14193 };
({ small: AssetRegistryDefault7, medium: _modDef14192, large: _modDef14193 });
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: AssetRegistryDefault8, medium: _modDef14195, large: _modDef14196 };
({ small: AssetRegistryDefault8, medium: _modDef14195, large: _modDef14196 });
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
