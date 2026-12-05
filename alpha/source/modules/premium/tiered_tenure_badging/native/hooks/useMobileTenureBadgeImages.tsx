// Module ID: 13863
// Function ID: 13864
// Name: useMobileTenureBadgeImages
// Dependencies: [1391, 13864, 13865, 13866, 13867, 13868, 13869, 13870, 13871, 13872, 13873, 13874, 13875, 13876, 13877, 13878, 13879, 13880, 13881, 13882, 13883, 13884, 13885, 13886, 13887, 2]
// Exports: getMobileTenureBadgeImages, useMobileTenureBadgeImages

// Module 13863 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import AssetRegistryDefault from "AssetRegistry" /* 13864 */;
import _modDef13865 from "module_13865" /* 13865 */;
import _modDef13866 from "module_13866" /* 13866 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13867 */;
import _modDef13868 from "module_13868" /* 13868 */;
import _modDef13869 from "module_13869" /* 13869 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13870 */;
import _modDef13871 from "module_13871" /* 13871 */;
import _modDef13872 from "module_13872" /* 13872 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 13873 */;
import _modDef13874 from "module_13874" /* 13874 */;
import _modDef13875 from "module_13875" /* 13875 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 13876 */;
import _modDef13877 from "module_13877" /* 13877 */;
import _modDef13878 from "module_13878" /* 13878 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 13879 */;
import _modDef13880 from "module_13880" /* 13880 */;
import _modDef13881 from "module_13881" /* 13881 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 13882 */;
import _modDef13883 from "module_13883" /* 13883 */;
import _modDef13884 from "module_13884" /* 13884 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 13885 */;
import _modDef13886 from "module_13886" /* 13886 */;
import _modDef13887 from "module_13887" /* 13887 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: AssetRegistryDefault, medium: _modDef13865, large: _modDef13866 };
({ small: AssetRegistryDefault, medium: _modDef13865, large: _modDef13866 });
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: AssetRegistryDefault2, medium: _modDef13868, large: _modDef13869 };
({ small: AssetRegistryDefault2, medium: _modDef13868, large: _modDef13869 });
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: AssetRegistryDefault3, medium: _modDef13871, large: _modDef13872 };
({ small: AssetRegistryDefault3, medium: _modDef13871, large: _modDef13872 });
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: AssetRegistryDefault4, medium: _modDef13874, large: _modDef13875 };
({ small: AssetRegistryDefault4, medium: _modDef13874, large: _modDef13875 });
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: AssetRegistryDefault5, medium: _modDef13877, large: _modDef13878 };
({ small: AssetRegistryDefault5, medium: _modDef13877, large: _modDef13878 });
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: AssetRegistryDefault6, medium: _modDef13880, large: _modDef13881 };
({ small: AssetRegistryDefault6, medium: _modDef13880, large: _modDef13881 });
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: AssetRegistryDefault7, medium: _modDef13883, large: _modDef13884 };
({ small: AssetRegistryDefault7, medium: _modDef13883, large: _modDef13884 });
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: AssetRegistryDefault8, medium: _modDef13886, large: _modDef13887 };
({ small: AssetRegistryDefault8, medium: _modDef13886, large: _modDef13887 });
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
