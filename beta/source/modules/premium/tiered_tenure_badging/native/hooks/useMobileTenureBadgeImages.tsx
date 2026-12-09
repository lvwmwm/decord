// Module ID: 13907
// Function ID: 13908
// Name: useMobileTenureBadgeImages
// Dependencies: [1391, 13908, 13909, 13910, 13911, 13912, 13913, 13914, 13915, 13916, 13917, 13918, 13919, 13920, 13921, 13922, 13923, 13924, 13925, 13926, 13927, 13928, 13929, 13930, 13931, 2]
// Exports: getMobileTenureBadgeImages, useMobileTenureBadgeImages

// Module 13907 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import AssetRegistryDefault from "AssetRegistry" /* 13908 */;
import _modDef13909 from "module_13909" /* 13909 */;
import _modDef13910 from "module_13910" /* 13910 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13911 */;
import _modDef13912 from "module_13912" /* 13912 */;
import _modDef13913 from "module_13913" /* 13913 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13914 */;
import _modDef13915 from "module_13915" /* 13915 */;
import _modDef13916 from "module_13916" /* 13916 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 13917 */;
import _modDef13918 from "module_13918" /* 13918 */;
import _modDef13919 from "module_13919" /* 13919 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 13920 */;
import _modDef13921 from "module_13921" /* 13921 */;
import _modDef13922 from "module_13922" /* 13922 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 13923 */;
import _modDef13924 from "module_13924" /* 13924 */;
import _modDef13925 from "module_13925" /* 13925 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 13926 */;
import _modDef13927 from "module_13927" /* 13927 */;
import _modDef13928 from "module_13928" /* 13928 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 13929 */;
import _modDef13930 from "module_13930" /* 13930 */;
import _modDef13931 from "module_13931" /* 13931 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: AssetRegistryDefault, medium: _modDef13909, large: _modDef13910 };
({ small: AssetRegistryDefault, medium: _modDef13909, large: _modDef13910 });
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: AssetRegistryDefault2, medium: _modDef13912, large: _modDef13913 };
({ small: AssetRegistryDefault2, medium: _modDef13912, large: _modDef13913 });
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: AssetRegistryDefault3, medium: _modDef13915, large: _modDef13916 };
({ small: AssetRegistryDefault3, medium: _modDef13915, large: _modDef13916 });
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: AssetRegistryDefault4, medium: _modDef13918, large: _modDef13919 };
({ small: AssetRegistryDefault4, medium: _modDef13918, large: _modDef13919 });
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: AssetRegistryDefault5, medium: _modDef13921, large: _modDef13922 };
({ small: AssetRegistryDefault5, medium: _modDef13921, large: _modDef13922 });
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: AssetRegistryDefault6, medium: _modDef13924, large: _modDef13925 };
({ small: AssetRegistryDefault6, medium: _modDef13924, large: _modDef13925 });
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: AssetRegistryDefault7, medium: _modDef13927, large: _modDef13928 };
({ small: AssetRegistryDefault7, medium: _modDef13927, large: _modDef13928 });
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: AssetRegistryDefault8, medium: _modDef13930, large: _modDef13931 };
({ small: AssetRegistryDefault8, medium: _modDef13930, large: _modDef13931 });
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
