// Module ID: 9883
// Function ID: 9884
// Name: useMobileTenureBadgeImages
// Dependencies: [1390, 9884, 9885, 9886, 9887, 9888, 9889, 9890, 9891, 9892, 9893, 9894, 9895, 9896, 9897, 9898, 9899, 9900, 9901, 9902, 9903, 9904, 9905, 9906, 9907, 2]
// Exports: getMobileTenureBadgeImages, useMobileTenureBadgeImages

// Module 9883 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1390 */;
import AssetRegistryDefault from "AssetRegistry" /* 9884 */;
import _modDef9885 from "module_9885" /* 9885 */;
import _modDef9886 from "module_9886" /* 9886 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 9887 */;
import _modDef9888 from "module_9888" /* 9888 */;
import _modDef9889 from "module_9889" /* 9889 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 9890 */;
import _modDef9891 from "module_9891" /* 9891 */;
import _modDef9892 from "module_9892" /* 9892 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 9893 */;
import _modDef9894 from "module_9894" /* 9894 */;
import _modDef9895 from "module_9895" /* 9895 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 9896 */;
import _modDef9897 from "module_9897" /* 9897 */;
import _modDef9898 from "module_9898" /* 9898 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 9899 */;
import _modDef9900 from "module_9900" /* 9900 */;
import _modDef9901 from "module_9901" /* 9901 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 9902 */;
import _modDef9903 from "module_9903" /* 9903 */;
import _modDef9904 from "module_9904" /* 9904 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 9905 */;
import _modDef9906 from "module_9906" /* 9906 */;
import _modDef9907 from "module_9907" /* 9907 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: AssetRegistryDefault, medium: _modDef9885, large: _modDef9886 };
({ small: AssetRegistryDefault, medium: _modDef9885, large: _modDef9886 });
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: AssetRegistryDefault2, medium: _modDef9888, large: _modDef9889 };
({ small: AssetRegistryDefault2, medium: _modDef9888, large: _modDef9889 });
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: AssetRegistryDefault3, medium: _modDef9891, large: _modDef9892 };
({ small: AssetRegistryDefault3, medium: _modDef9891, large: _modDef9892 });
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: AssetRegistryDefault4, medium: _modDef9894, large: _modDef9895 };
({ small: AssetRegistryDefault4, medium: _modDef9894, large: _modDef9895 });
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: AssetRegistryDefault5, medium: _modDef9897, large: _modDef9898 };
({ small: AssetRegistryDefault5, medium: _modDef9897, large: _modDef9898 });
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: AssetRegistryDefault6, medium: _modDef9900, large: _modDef9901 };
({ small: AssetRegistryDefault6, medium: _modDef9900, large: _modDef9901 });
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: AssetRegistryDefault7, medium: _modDef9903, large: _modDef9904 };
({ small: AssetRegistryDefault7, medium: _modDef9903, large: _modDef9904 });
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: AssetRegistryDefault8, medium: _modDef9906, large: _modDef9907 };
({ small: AssetRegistryDefault8, medium: _modDef9906, large: _modDef9907 });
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
