// Module ID: 14134
// Function ID: 14135
// Name: useMobileTenureBadgeImages
// Dependencies: [1392, 14135, 14136, 14137, 14138, 14139, 14140, 14141, 14142, 14143, 14144, 14145, 14146, 14147, 14148, 14149, 14150, 14151, 14152, 14153, 14154, 14155, 14156, 14157, 14158, 2]
// Exports: getMobileTenureBadgeImages, useMobileTenureBadgeImages

// Module 14134 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1392 */;
import AssetRegistryDefault from "AssetRegistry" /* 14135 */;
import _modDef14136 from "module_14136" /* 14136 */;
import _modDef14137 from "module_14137" /* 14137 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 14138 */;
import _modDef14139 from "module_14139" /* 14139 */;
import _modDef14140 from "module_14140" /* 14140 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 14141 */;
import _modDef14142 from "module_14142" /* 14142 */;
import _modDef14143 from "module_14143" /* 14143 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 14144 */;
import _modDef14145 from "module_14145" /* 14145 */;
import _modDef14146 from "module_14146" /* 14146 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 14147 */;
import _modDef14148 from "module_14148" /* 14148 */;
import _modDef14149 from "module_14149" /* 14149 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 14150 */;
import _modDef14151 from "module_14151" /* 14151 */;
import _modDef14152 from "module_14152" /* 14152 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 14153 */;
import _modDef14154 from "module_14154" /* 14154 */;
import _modDef14155 from "module_14155" /* 14155 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 14156 */;
import _modDef14157 from "module_14157" /* 14157 */;
import _modDef14158 from "module_14158" /* 14158 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: AssetRegistryDefault, medium: _modDef14136, large: _modDef14137 };
({ small: AssetRegistryDefault, medium: _modDef14136, large: _modDef14137 });
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: AssetRegistryDefault2, medium: _modDef14139, large: _modDef14140 };
({ small: AssetRegistryDefault2, medium: _modDef14139, large: _modDef14140 });
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: AssetRegistryDefault3, medium: _modDef14142, large: _modDef14143 };
({ small: AssetRegistryDefault3, medium: _modDef14142, large: _modDef14143 });
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: AssetRegistryDefault4, medium: _modDef14145, large: _modDef14146 };
({ small: AssetRegistryDefault4, medium: _modDef14145, large: _modDef14146 });
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: AssetRegistryDefault5, medium: _modDef14148, large: _modDef14149 };
({ small: AssetRegistryDefault5, medium: _modDef14148, large: _modDef14149 });
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: AssetRegistryDefault6, medium: _modDef14151, large: _modDef14152 };
({ small: AssetRegistryDefault6, medium: _modDef14151, large: _modDef14152 });
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: AssetRegistryDefault7, medium: _modDef14154, large: _modDef14155 };
({ small: AssetRegistryDefault7, medium: _modDef14154, large: _modDef14155 });
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: AssetRegistryDefault8, medium: _modDef14157, large: _modDef14158 };
({ small: AssetRegistryDefault8, medium: _modDef14157, large: _modDef14158 });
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
