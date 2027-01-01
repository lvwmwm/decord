// Module ID: 14625
// Function ID: 14626
// Name: useMobileTenureBadgeImages
// Dependencies: [1394, 14626, 14627, 14628, 14629, 14630, 14631, 14632, 14633, 14634, 14635, 14636, 14637, 14638, 14639, 14640, 14641, 14642, 14643, 14644, 14645, 14646, 14647, 14648, 14649, 2]
// Exports: getMobileTenureBadgeImages, useMobileTenureBadgeImages

// Module 14625 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1394 */;
import AssetRegistryDefault from "AssetRegistry" /* 14626 */;
import _modDef14627 from "module_14627" /* 14627 */;
import _modDef14628 from "module_14628" /* 14628 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 14629 */;
import _modDef14630 from "module_14630" /* 14630 */;
import _modDef14631 from "module_14631" /* 14631 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 14632 */;
import _modDef14633 from "module_14633" /* 14633 */;
import _modDef14634 from "module_14634" /* 14634 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 14635 */;
import _modDef14636 from "module_14636" /* 14636 */;
import _modDef14637 from "module_14637" /* 14637 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 14638 */;
import _modDef14639 from "module_14639" /* 14639 */;
import _modDef14640 from "module_14640" /* 14640 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 14641 */;
import _modDef14642 from "module_14642" /* 14642 */;
import _modDef14643 from "module_14643" /* 14643 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 14644 */;
import _modDef14645 from "module_14645" /* 14645 */;
import _modDef14646 from "module_14646" /* 14646 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 14647 */;
import _modDef14648 from "module_14648" /* 14648 */;
import _modDef14649 from "module_14649" /* 14649 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: AssetRegistryDefault, medium: _modDef14627, large: _modDef14628 };
({ small: AssetRegistryDefault, medium: _modDef14627, large: _modDef14628 });
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: AssetRegistryDefault2, medium: _modDef14630, large: _modDef14631 };
({ small: AssetRegistryDefault2, medium: _modDef14630, large: _modDef14631 });
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: AssetRegistryDefault3, medium: _modDef14633, large: _modDef14634 };
({ small: AssetRegistryDefault3, medium: _modDef14633, large: _modDef14634 });
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: AssetRegistryDefault4, medium: _modDef14636, large: _modDef14637 };
({ small: AssetRegistryDefault4, medium: _modDef14636, large: _modDef14637 });
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: AssetRegistryDefault5, medium: _modDef14639, large: _modDef14640 };
({ small: AssetRegistryDefault5, medium: _modDef14639, large: _modDef14640 });
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: AssetRegistryDefault6, medium: _modDef14642, large: _modDef14643 };
({ small: AssetRegistryDefault6, medium: _modDef14642, large: _modDef14643 });
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: AssetRegistryDefault7, medium: _modDef14645, large: _modDef14646 };
({ small: AssetRegistryDefault7, medium: _modDef14645, large: _modDef14646 });
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: AssetRegistryDefault8, medium: _modDef14648, large: _modDef14649 };
({ small: AssetRegistryDefault8, medium: _modDef14648, large: _modDef14649 });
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
