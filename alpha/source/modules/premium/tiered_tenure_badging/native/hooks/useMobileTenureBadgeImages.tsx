// Module ID: 13799
// Function ID: 13800
// Name: useMobileTenureBadgeImages
// Dependencies: [1391, 13800, 13801, 13802, 13803, 13804, 13805, 13806, 13807, 13808, 13809, 13810, 13811, 13812, 13813, 13814, 13815, 13816, 13817, 13818, 13819, 13820, 13821, 13822, 13823, 2]
// Exports: getMobileTenureBadgeImages, useMobileTenureBadgeImages

// Module 13799 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import AssetRegistryDefault from "AssetRegistry" /* 13800 */;
import _modDef13801 from "module_13801" /* 13801 */;
import _modDef13802 from "module_13802" /* 13802 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13803 */;
import _modDef13804 from "module_13804" /* 13804 */;
import _modDef13805 from "module_13805" /* 13805 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13806 */;
import _modDef13807 from "module_13807" /* 13807 */;
import _modDef13808 from "module_13808" /* 13808 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 13809 */;
import _modDef13810 from "module_13810" /* 13810 */;
import _modDef13811 from "module_13811" /* 13811 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 13812 */;
import _modDef13813 from "module_13813" /* 13813 */;
import _modDef13814 from "module_13814" /* 13814 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 13815 */;
import _modDef13816 from "module_13816" /* 13816 */;
import _modDef13817 from "module_13817" /* 13817 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 13818 */;
import _modDef13819 from "module_13819" /* 13819 */;
import _modDef13820 from "module_13820" /* 13820 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 13821 */;
import _modDef13822 from "module_13822" /* 13822 */;
import _modDef13823 from "module_13823" /* 13823 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: AssetRegistryDefault, medium: _modDef13801, large: _modDef13802 };
({ small: AssetRegistryDefault, medium: _modDef13801, large: _modDef13802 });
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: AssetRegistryDefault2, medium: _modDef13804, large: _modDef13805 };
({ small: AssetRegistryDefault2, medium: _modDef13804, large: _modDef13805 });
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: AssetRegistryDefault3, medium: _modDef13807, large: _modDef13808 };
({ small: AssetRegistryDefault3, medium: _modDef13807, large: _modDef13808 });
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: AssetRegistryDefault4, medium: _modDef13810, large: _modDef13811 };
({ small: AssetRegistryDefault4, medium: _modDef13810, large: _modDef13811 });
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: AssetRegistryDefault5, medium: _modDef13813, large: _modDef13814 };
({ small: AssetRegistryDefault5, medium: _modDef13813, large: _modDef13814 });
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: AssetRegistryDefault6, medium: _modDef13816, large: _modDef13817 };
({ small: AssetRegistryDefault6, medium: _modDef13816, large: _modDef13817 });
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: AssetRegistryDefault7, medium: _modDef13819, large: _modDef13820 };
({ small: AssetRegistryDefault7, medium: _modDef13819, large: _modDef13820 });
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: AssetRegistryDefault8, medium: _modDef13822, large: _modDef13823 };
({ small: AssetRegistryDefault8, medium: _modDef13822, large: _modDef13823 });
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
