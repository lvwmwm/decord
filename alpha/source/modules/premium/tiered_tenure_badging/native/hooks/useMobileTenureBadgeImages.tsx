// Module ID: 13979
// Function ID: 13980
// Name: useMobileTenureBadgeImages
// Dependencies: [1391, 13980, 13981, 13982, 13983, 13984, 13985, 13986, 13987, 13988, 13989, 13990, 13991, 13992, 13993, 13994, 13995, 13996, 13997, 13998, 13999, 14000, 14001, 14002, 14003, 2]
// Exports: getMobileTenureBadgeImages, useMobileTenureBadgeImages

// Module 13979 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import AssetRegistryDefault from "AssetRegistry" /* 13980 */;
import _modDef13981 from "module_13981" /* 13981 */;
import _modDef13982 from "module_13982" /* 13982 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13983 */;
import _modDef13984 from "module_13984" /* 13984 */;
import _modDef13985 from "module_13985" /* 13985 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13986 */;
import _modDef13987 from "module_13987" /* 13987 */;
import _modDef13988 from "module_13988" /* 13988 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 13989 */;
import _modDef13990 from "module_13990" /* 13990 */;
import _modDef13991 from "module_13991" /* 13991 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 13992 */;
import _modDef13993 from "module_13993" /* 13993 */;
import _modDef13994 from "module_13994" /* 13994 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 13995 */;
import _modDef13996 from "module_13996" /* 13996 */;
import _modDef13997 from "module_13997" /* 13997 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 13998 */;
import _modDef13999 from "module_13999" /* 13999 */;
import _modDef14000 from "module_14000" /* 14000 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 14001 */;
import _modDef14002 from "module_14002" /* 14002 */;
import _modDef14003 from "module_14003" /* 14003 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: AssetRegistryDefault, medium: _modDef13981, large: _modDef13982 };
({ small: AssetRegistryDefault, medium: _modDef13981, large: _modDef13982 });
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: AssetRegistryDefault2, medium: _modDef13984, large: _modDef13985 };
({ small: AssetRegistryDefault2, medium: _modDef13984, large: _modDef13985 });
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: AssetRegistryDefault3, medium: _modDef13987, large: _modDef13988 };
({ small: AssetRegistryDefault3, medium: _modDef13987, large: _modDef13988 });
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: AssetRegistryDefault4, medium: _modDef13990, large: _modDef13991 };
({ small: AssetRegistryDefault4, medium: _modDef13990, large: _modDef13991 });
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: AssetRegistryDefault5, medium: _modDef13993, large: _modDef13994 };
({ small: AssetRegistryDefault5, medium: _modDef13993, large: _modDef13994 });
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: AssetRegistryDefault6, medium: _modDef13996, large: _modDef13997 };
({ small: AssetRegistryDefault6, medium: _modDef13996, large: _modDef13997 });
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: AssetRegistryDefault7, medium: _modDef13999, large: _modDef14000 };
({ small: AssetRegistryDefault7, medium: _modDef13999, large: _modDef14000 });
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: AssetRegistryDefault8, medium: _modDef14002, large: _modDef14003 };
({ small: AssetRegistryDefault8, medium: _modDef14002, large: _modDef14003 });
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
