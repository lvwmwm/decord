// Module ID: 13734
// Function ID: 13735
// Name: useMobileTenureBadgeImages
// Dependencies: [1390, 13735, 13736, 13737, 13738, 13739, 13740, 13741, 13742, 13743, 13744, 13745, 13746, 13747, 13748, 13749, 13750, 13751, 13752, 13753, 13754, 13755, 13756, 13757, 13758, 2]
// Exports: getMobileTenureBadgeImages, useMobileTenureBadgeImages

// Module 13734 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1390 */;
import AssetRegistryDefault from "AssetRegistry" /* 13735 */;
import _modDef13736 from "module_13736" /* 13736 */;
import _modDef13737 from "module_13737" /* 13737 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13738 */;
import _modDef13739 from "module_13739" /* 13739 */;
import _modDef13740 from "module_13740" /* 13740 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13741 */;
import _modDef13742 from "module_13742" /* 13742 */;
import _modDef13743 from "module_13743" /* 13743 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 13744 */;
import _modDef13745 from "module_13745" /* 13745 */;
import _modDef13746 from "module_13746" /* 13746 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 13747 */;
import _modDef13748 from "module_13748" /* 13748 */;
import _modDef13749 from "module_13749" /* 13749 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 13750 */;
import _modDef13751 from "module_13751" /* 13751 */;
import _modDef13752 from "module_13752" /* 13752 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 13753 */;
import _modDef13754 from "module_13754" /* 13754 */;
import _modDef13755 from "module_13755" /* 13755 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 13756 */;
import _modDef13757 from "module_13757" /* 13757 */;
import _modDef13758 from "module_13758" /* 13758 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: AssetRegistryDefault, medium: _modDef13736, large: _modDef13737 };
({ small: AssetRegistryDefault, medium: _modDef13736, large: _modDef13737 });
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: AssetRegistryDefault2, medium: _modDef13739, large: _modDef13740 };
({ small: AssetRegistryDefault2, medium: _modDef13739, large: _modDef13740 });
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: AssetRegistryDefault3, medium: _modDef13742, large: _modDef13743 };
({ small: AssetRegistryDefault3, medium: _modDef13742, large: _modDef13743 });
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: AssetRegistryDefault4, medium: _modDef13745, large: _modDef13746 };
({ small: AssetRegistryDefault4, medium: _modDef13745, large: _modDef13746 });
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: AssetRegistryDefault5, medium: _modDef13748, large: _modDef13749 };
({ small: AssetRegistryDefault5, medium: _modDef13748, large: _modDef13749 });
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: AssetRegistryDefault6, medium: _modDef13751, large: _modDef13752 };
({ small: AssetRegistryDefault6, medium: _modDef13751, large: _modDef13752 });
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: AssetRegistryDefault7, medium: _modDef13754, large: _modDef13755 };
({ small: AssetRegistryDefault7, medium: _modDef13754, large: _modDef13755 });
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: AssetRegistryDefault8, medium: _modDef13757, large: _modDef13758 };
({ small: AssetRegistryDefault8, medium: _modDef13757, large: _modDef13758 });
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
