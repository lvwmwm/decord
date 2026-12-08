// Module ID: 13915
// Function ID: 13916
// Name: useMobileTenureBadgeImages
// Dependencies: [1391, 13916, 13917, 13918, 13919, 13920, 13921, 13922, 13923, 13924, 13925, 13926, 13927, 13928, 13929, 13930, 13931, 13932, 13933, 13934, 13935, 13936, 13937, 13938, 13939, 2]
// Exports: getMobileTenureBadgeImages, useMobileTenureBadgeImages

// Module 13915 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import AssetRegistryDefault from "AssetRegistry" /* 13916 */;
import _modDef13917 from "module_13917" /* 13917 */;
import _modDef13918 from "module_13918" /* 13918 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13919 */;
import _modDef13920 from "module_13920" /* 13920 */;
import _modDef13921 from "module_13921" /* 13921 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13922 */;
import _modDef13923 from "module_13923" /* 13923 */;
import _modDef13924 from "module_13924" /* 13924 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 13925 */;
import _modDef13926 from "module_13926" /* 13926 */;
import _modDef13927 from "module_13927" /* 13927 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 13928 */;
import _modDef13929 from "module_13929" /* 13929 */;
import _modDef13930 from "module_13930" /* 13930 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 13931 */;
import _modDef13932 from "module_13932" /* 13932 */;
import _modDef13933 from "module_13933" /* 13933 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 13934 */;
import _modDef13935 from "module_13935" /* 13935 */;
import _modDef13936 from "module_13936" /* 13936 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 13937 */;
import _modDef13938 from "module_13938" /* 13938 */;
import _modDef13939 from "module_13939" /* 13939 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: AssetRegistryDefault, medium: _modDef13917, large: _modDef13918 };
({ small: AssetRegistryDefault, medium: _modDef13917, large: _modDef13918 });
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: AssetRegistryDefault2, medium: _modDef13920, large: _modDef13921 };
({ small: AssetRegistryDefault2, medium: _modDef13920, large: _modDef13921 });
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: AssetRegistryDefault3, medium: _modDef13923, large: _modDef13924 };
({ small: AssetRegistryDefault3, medium: _modDef13923, large: _modDef13924 });
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: AssetRegistryDefault4, medium: _modDef13926, large: _modDef13927 };
({ small: AssetRegistryDefault4, medium: _modDef13926, large: _modDef13927 });
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: AssetRegistryDefault5, medium: _modDef13929, large: _modDef13930 };
({ small: AssetRegistryDefault5, medium: _modDef13929, large: _modDef13930 });
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: AssetRegistryDefault6, medium: _modDef13932, large: _modDef13933 };
({ small: AssetRegistryDefault6, medium: _modDef13932, large: _modDef13933 });
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: AssetRegistryDefault7, medium: _modDef13935, large: _modDef13936 };
({ small: AssetRegistryDefault7, medium: _modDef13935, large: _modDef13936 });
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: AssetRegistryDefault8, medium: _modDef13938, large: _modDef13939 };
({ small: AssetRegistryDefault8, medium: _modDef13938, large: _modDef13939 });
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
