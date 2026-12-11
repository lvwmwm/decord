// Module ID: 13996
// Function ID: 13997
// Name: useMobileTenureBadgeImages
// Dependencies: [1391, 13997, 13998, 13999, 14000, 14001, 14002, 14003, 14004, 14005, 14006, 14007, 14008, 14009, 14010, 14011, 14012, 14013, 14014, 14015, 14016, 14017, 14018, 14019, 14020, 2]
// Exports: getMobileTenureBadgeImages, useMobileTenureBadgeImages

// Module 13996 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import AssetRegistryDefault from "AssetRegistry" /* 13997 */;
import _modDef13998 from "module_13998" /* 13998 */;
import _modDef13999 from "module_13999" /* 13999 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 14000 */;
import _modDef14001 from "module_14001" /* 14001 */;
import _modDef14002 from "module_14002" /* 14002 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 14003 */;
import _modDef14004 from "module_14004" /* 14004 */;
import _modDef14005 from "module_14005" /* 14005 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 14006 */;
import _modDef14007 from "module_14007" /* 14007 */;
import _modDef14008 from "module_14008" /* 14008 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 14009 */;
import _modDef14010 from "module_14010" /* 14010 */;
import _modDef14011 from "module_14011" /* 14011 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 14012 */;
import _modDef14013 from "module_14013" /* 14013 */;
import _modDef14014 from "module_14014" /* 14014 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 14015 */;
import _modDef14016 from "module_14016" /* 14016 */;
import _modDef14017 from "module_14017" /* 14017 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 14018 */;
import _modDef14019 from "module_14019" /* 14019 */;
import _modDef14020 from "module_14020" /* 14020 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: AssetRegistryDefault, medium: _modDef13998, large: _modDef13999 };
({ small: AssetRegistryDefault, medium: _modDef13998, large: _modDef13999 });
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: AssetRegistryDefault2, medium: _modDef14001, large: _modDef14002 };
({ small: AssetRegistryDefault2, medium: _modDef14001, large: _modDef14002 });
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: AssetRegistryDefault3, medium: _modDef14004, large: _modDef14005 };
({ small: AssetRegistryDefault3, medium: _modDef14004, large: _modDef14005 });
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: AssetRegistryDefault4, medium: _modDef14007, large: _modDef14008 };
({ small: AssetRegistryDefault4, medium: _modDef14007, large: _modDef14008 });
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: AssetRegistryDefault5, medium: _modDef14010, large: _modDef14011 };
({ small: AssetRegistryDefault5, medium: _modDef14010, large: _modDef14011 });
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: AssetRegistryDefault6, medium: _modDef14013, large: _modDef14014 };
({ small: AssetRegistryDefault6, medium: _modDef14013, large: _modDef14014 });
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: AssetRegistryDefault7, medium: _modDef14016, large: _modDef14017 };
({ small: AssetRegistryDefault7, medium: _modDef14016, large: _modDef14017 });
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: AssetRegistryDefault8, medium: _modDef14019, large: _modDef14020 };
({ small: AssetRegistryDefault8, medium: _modDef14019, large: _modDef14020 });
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
