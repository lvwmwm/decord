// Module ID: 9826
// Function ID: 9827
// Name: useMobileTenureBadgeImages
// Dependencies: [1389, 9827, 9828, 9829, 9830, 9831, 9832, 9833, 9834, 9835, 9836, 9837, 9838, 9839, 9840, 9841, 9842, 9843, 9844, 9845, 9846, 9847, 9848, 9849, 9850, 2]
// Exports: getMobileTenureBadgeImages, useMobileTenureBadgeImages

// Module 9826 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1389 */;
import AssetRegistryDefault from "AssetRegistry" /* 9827 */;
import _modDef9828 from "module_9828" /* 9828 */;
import _modDef9829 from "module_9829" /* 9829 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 9830 */;
import _modDef9831 from "module_9831" /* 9831 */;
import _modDef9832 from "module_9832" /* 9832 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 9833 */;
import _modDef9834 from "module_9834" /* 9834 */;
import _modDef9835 from "module_9835" /* 9835 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 9836 */;
import _modDef9837 from "module_9837" /* 9837 */;
import _modDef9838 from "module_9838" /* 9838 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 9839 */;
import _modDef9840 from "module_9840" /* 9840 */;
import _modDef9841 from "module_9841" /* 9841 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 9842 */;
import _modDef9843 from "module_9843" /* 9843 */;
import _modDef9844 from "module_9844" /* 9844 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 9845 */;
import _modDef9846 from "module_9846" /* 9846 */;
import _modDef9847 from "module_9847" /* 9847 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 9848 */;
import _modDef9849 from "module_9849" /* 9849 */;
import _modDef9850 from "module_9850" /* 9850 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: AssetRegistryDefault, medium: _modDef9828, large: _modDef9829 };
({ small: AssetRegistryDefault, medium: _modDef9828, large: _modDef9829 });
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: AssetRegistryDefault2, medium: _modDef9831, large: _modDef9832 };
({ small: AssetRegistryDefault2, medium: _modDef9831, large: _modDef9832 });
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: AssetRegistryDefault3, medium: _modDef9834, large: _modDef9835 };
({ small: AssetRegistryDefault3, medium: _modDef9834, large: _modDef9835 });
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: AssetRegistryDefault4, medium: _modDef9837, large: _modDef9838 };
({ small: AssetRegistryDefault4, medium: _modDef9837, large: _modDef9838 });
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: AssetRegistryDefault5, medium: _modDef9840, large: _modDef9841 };
({ small: AssetRegistryDefault5, medium: _modDef9840, large: _modDef9841 });
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: AssetRegistryDefault6, medium: _modDef9843, large: _modDef9844 };
({ small: AssetRegistryDefault6, medium: _modDef9843, large: _modDef9844 });
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: AssetRegistryDefault7, medium: _modDef9846, large: _modDef9847 };
({ small: AssetRegistryDefault7, medium: _modDef9846, large: _modDef9847 });
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: AssetRegistryDefault8, medium: _modDef9849, large: _modDef9850 };
({ small: AssetRegistryDefault8, medium: _modDef9849, large: _modDef9850 });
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
