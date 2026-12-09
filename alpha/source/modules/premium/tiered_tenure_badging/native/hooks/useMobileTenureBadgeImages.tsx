// Module ID: 13939
// Function ID: 13940
// Name: useMobileTenureBadgeImages
// Dependencies: [1391, 13940, 13941, 13942, 13943, 13944, 13945, 13946, 13947, 13948, 13949, 13950, 13951, 13952, 13953, 13954, 13955, 13956, 13957, 13958, 13959, 13960, 13961, 13962, 13963, 2]
// Exports: getMobileTenureBadgeImages, useMobileTenureBadgeImages

// Module 13939 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import AssetRegistryDefault from "AssetRegistry" /* 13940 */;
import _modDef13941 from "module_13941" /* 13941 */;
import _modDef13942 from "module_13942" /* 13942 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13943 */;
import _modDef13944 from "module_13944" /* 13944 */;
import _modDef13945 from "module_13945" /* 13945 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13946 */;
import _modDef13947 from "module_13947" /* 13947 */;
import _modDef13948 from "module_13948" /* 13948 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 13949 */;
import _modDef13950 from "module_13950" /* 13950 */;
import _modDef13951 from "module_13951" /* 13951 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 13952 */;
import _modDef13953 from "module_13953" /* 13953 */;
import _modDef13954 from "module_13954" /* 13954 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 13955 */;
import _modDef13956 from "module_13956" /* 13956 */;
import _modDef13957 from "module_13957" /* 13957 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 13958 */;
import _modDef13959 from "module_13959" /* 13959 */;
import _modDef13960 from "module_13960" /* 13960 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 13961 */;
import _modDef13962 from "module_13962" /* 13962 */;
import _modDef13963 from "module_13963" /* 13963 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: AssetRegistryDefault, medium: _modDef13941, large: _modDef13942 };
({ small: AssetRegistryDefault, medium: _modDef13941, large: _modDef13942 });
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: AssetRegistryDefault2, medium: _modDef13944, large: _modDef13945 };
({ small: AssetRegistryDefault2, medium: _modDef13944, large: _modDef13945 });
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: AssetRegistryDefault3, medium: _modDef13947, large: _modDef13948 };
({ small: AssetRegistryDefault3, medium: _modDef13947, large: _modDef13948 });
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: AssetRegistryDefault4, medium: _modDef13950, large: _modDef13951 };
({ small: AssetRegistryDefault4, medium: _modDef13950, large: _modDef13951 });
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: AssetRegistryDefault5, medium: _modDef13953, large: _modDef13954 };
({ small: AssetRegistryDefault5, medium: _modDef13953, large: _modDef13954 });
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: AssetRegistryDefault6, medium: _modDef13956, large: _modDef13957 };
({ small: AssetRegistryDefault6, medium: _modDef13956, large: _modDef13957 });
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: AssetRegistryDefault7, medium: _modDef13959, large: _modDef13960 };
({ small: AssetRegistryDefault7, medium: _modDef13959, large: _modDef13960 });
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: AssetRegistryDefault8, medium: _modDef13962, large: _modDef13963 };
({ small: AssetRegistryDefault8, medium: _modDef13962, large: _modDef13963 });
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
