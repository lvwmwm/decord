// Module ID: 9884
// Function ID: 9885
// Name: useMobileTenureBadgeImages
// Dependencies: [1390, 9885, 9886, 9887, 9888, 9889, 9890, 9891, 9892, 9893, 9894, 9895, 9896, 9897, 9898, 9899, 9900, 9901, 9902, 9903, 9904, 9905, 9906, 9907, 9908, 2]
// Exports: getMobileTenureBadgeImages, useMobileTenureBadgeImages

// Module 9884 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1390 */;
import AssetRegistryDefault from "AssetRegistry" /* 9885 */;
import _modDef9886 from "module_9886" /* 9886 */;
import _modDef9887 from "module_9887" /* 9887 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 9888 */;
import _modDef9889 from "module_9889" /* 9889 */;
import _modDef9890 from "module_9890" /* 9890 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 9891 */;
import _modDef9892 from "module_9892" /* 9892 */;
import _modDef9893 from "module_9893" /* 9893 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 9894 */;
import _modDef9895 from "module_9895" /* 9895 */;
import _modDef9896 from "module_9896" /* 9896 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 9897 */;
import _modDef9898 from "module_9898" /* 9898 */;
import _modDef9899 from "module_9899" /* 9899 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 9900 */;
import _modDef9901 from "module_9901" /* 9901 */;
import _modDef9902 from "module_9902" /* 9902 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 9903 */;
import _modDef9904 from "module_9904" /* 9904 */;
import _modDef9905 from "module_9905" /* 9905 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 9906 */;
import _modDef9907 from "module_9907" /* 9907 */;
import _modDef9908 from "module_9908" /* 9908 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: AssetRegistryDefault, medium: _modDef9886, large: _modDef9887 };
({ small: AssetRegistryDefault, medium: _modDef9886, large: _modDef9887 });
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: AssetRegistryDefault2, medium: _modDef9889, large: _modDef9890 };
({ small: AssetRegistryDefault2, medium: _modDef9889, large: _modDef9890 });
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: AssetRegistryDefault3, medium: _modDef9892, large: _modDef9893 };
({ small: AssetRegistryDefault3, medium: _modDef9892, large: _modDef9893 });
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: AssetRegistryDefault4, medium: _modDef9895, large: _modDef9896 };
({ small: AssetRegistryDefault4, medium: _modDef9895, large: _modDef9896 });
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: AssetRegistryDefault5, medium: _modDef9898, large: _modDef9899 };
({ small: AssetRegistryDefault5, medium: _modDef9898, large: _modDef9899 });
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: AssetRegistryDefault6, medium: _modDef9901, large: _modDef9902 };
({ small: AssetRegistryDefault6, medium: _modDef9901, large: _modDef9902 });
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: AssetRegistryDefault7, medium: _modDef9904, large: _modDef9905 };
({ small: AssetRegistryDefault7, medium: _modDef9904, large: _modDef9905 });
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: AssetRegistryDefault8, medium: _modDef9907, large: _modDef9908 };
({ small: AssetRegistryDefault8, medium: _modDef9907, large: _modDef9908 });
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
