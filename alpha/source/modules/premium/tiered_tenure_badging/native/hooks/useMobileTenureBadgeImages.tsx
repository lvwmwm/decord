// Module ID: 14136
// Function ID: 14137
// Name: useMobileTenureBadgeImages
// Dependencies: [1392, 14137, 14138, 14139, 14140, 14141, 14142, 14143, 14144, 14145, 14146, 14147, 14148, 14149, 14150, 14151, 14152, 14153, 14154, 14155, 14156, 14157, 14158, 14159, 14160, 2]
// Exports: getMobileTenureBadgeImages, useMobileTenureBadgeImages

// Module 14136 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1392 */;
import AssetRegistryDefault from "AssetRegistry" /* 14137 */;
import _modDef14138 from "module_14138" /* 14138 */;
import _modDef14139 from "module_14139" /* 14139 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 14140 */;
import _modDef14141 from "module_14141" /* 14141 */;
import _modDef14142 from "module_14142" /* 14142 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 14143 */;
import _modDef14144 from "module_14144" /* 14144 */;
import _modDef14145 from "module_14145" /* 14145 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 14146 */;
import _modDef14147 from "module_14147" /* 14147 */;
import _modDef14148 from "module_14148" /* 14148 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 14149 */;
import _modDef14150 from "module_14150" /* 14150 */;
import _modDef14151 from "module_14151" /* 14151 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 14152 */;
import _modDef14153 from "module_14153" /* 14153 */;
import _modDef14154 from "module_14154" /* 14154 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 14155 */;
import _modDef14156 from "module_14156" /* 14156 */;
import _modDef14157 from "module_14157" /* 14157 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 14158 */;
import _modDef14159 from "module_14159" /* 14159 */;
import _modDef14160 from "module_14160" /* 14160 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: AssetRegistryDefault, medium: _modDef14138, large: _modDef14139 };
({ small: AssetRegistryDefault, medium: _modDef14138, large: _modDef14139 });
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: AssetRegistryDefault2, medium: _modDef14141, large: _modDef14142 };
({ small: AssetRegistryDefault2, medium: _modDef14141, large: _modDef14142 });
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: AssetRegistryDefault3, medium: _modDef14144, large: _modDef14145 };
({ small: AssetRegistryDefault3, medium: _modDef14144, large: _modDef14145 });
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: AssetRegistryDefault4, medium: _modDef14147, large: _modDef14148 };
({ small: AssetRegistryDefault4, medium: _modDef14147, large: _modDef14148 });
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: AssetRegistryDefault5, medium: _modDef14150, large: _modDef14151 };
({ small: AssetRegistryDefault5, medium: _modDef14150, large: _modDef14151 });
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: AssetRegistryDefault6, medium: _modDef14153, large: _modDef14154 };
({ small: AssetRegistryDefault6, medium: _modDef14153, large: _modDef14154 });
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: AssetRegistryDefault7, medium: _modDef14156, large: _modDef14157 };
({ small: AssetRegistryDefault7, medium: _modDef14156, large: _modDef14157 });
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: AssetRegistryDefault8, medium: _modDef14159, large: _modDef14160 };
({ small: AssetRegistryDefault8, medium: _modDef14159, large: _modDef14160 });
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
