// Module ID: 13800
// Function ID: 13801
// Name: useMobileTenureBadgeImages
// Dependencies: [1391, 13801, 13802, 13803, 13804, 13805, 13806, 13807, 13808, 13809, 13810, 13811, 13812, 13813, 13814, 13815, 13816, 13817, 13818, 13819, 13820, 13821, 13822, 13823, 13824, 2]
// Exports: getMobileTenureBadgeImages, useMobileTenureBadgeImages

// Module 13800 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import AssetRegistryDefault from "AssetRegistry" /* 13801 */;
import _modDef13802 from "module_13802" /* 13802 */;
import _modDef13803 from "module_13803" /* 13803 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13804 */;
import _modDef13805 from "module_13805" /* 13805 */;
import _modDef13806 from "module_13806" /* 13806 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13807 */;
import _modDef13808 from "module_13808" /* 13808 */;
import _modDef13809 from "module_13809" /* 13809 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 13810 */;
import _modDef13811 from "module_13811" /* 13811 */;
import _modDef13812 from "module_13812" /* 13812 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 13813 */;
import _modDef13814 from "module_13814" /* 13814 */;
import _modDef13815 from "module_13815" /* 13815 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 13816 */;
import _modDef13817 from "module_13817" /* 13817 */;
import _modDef13818 from "module_13818" /* 13818 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 13819 */;
import _modDef13820 from "module_13820" /* 13820 */;
import _modDef13821 from "module_13821" /* 13821 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 13822 */;
import _modDef13823 from "module_13823" /* 13823 */;
import _modDef13824 from "module_13824" /* 13824 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: AssetRegistryDefault, medium: _modDef13802, large: _modDef13803 };
({ small: AssetRegistryDefault, medium: _modDef13802, large: _modDef13803 });
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: AssetRegistryDefault2, medium: _modDef13805, large: _modDef13806 };
({ small: AssetRegistryDefault2, medium: _modDef13805, large: _modDef13806 });
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: AssetRegistryDefault3, medium: _modDef13808, large: _modDef13809 };
({ small: AssetRegistryDefault3, medium: _modDef13808, large: _modDef13809 });
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: AssetRegistryDefault4, medium: _modDef13811, large: _modDef13812 };
({ small: AssetRegistryDefault4, medium: _modDef13811, large: _modDef13812 });
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: AssetRegistryDefault5, medium: _modDef13814, large: _modDef13815 };
({ small: AssetRegistryDefault5, medium: _modDef13814, large: _modDef13815 });
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: AssetRegistryDefault6, medium: _modDef13817, large: _modDef13818 };
({ small: AssetRegistryDefault6, medium: _modDef13817, large: _modDef13818 });
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: AssetRegistryDefault7, medium: _modDef13820, large: _modDef13821 };
({ small: AssetRegistryDefault7, medium: _modDef13820, large: _modDef13821 });
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: AssetRegistryDefault8, medium: _modDef13823, large: _modDef13824 };
({ small: AssetRegistryDefault8, medium: _modDef13823, large: _modDef13824 });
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
