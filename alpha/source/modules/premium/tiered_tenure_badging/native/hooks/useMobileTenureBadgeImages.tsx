// Module ID: 14612
// Function ID: 14613
// Name: useMobileTenureBadgeImages
// Dependencies: [1394, 14613, 14614, 14615, 14616, 14617, 14618, 14619, 14620, 14621, 14622, 14623, 14624, 14625, 14626, 14627, 14628, 14629, 14630, 14631, 14632, 14633, 14634, 14635, 14636, 2]
// Exports: getMobileTenureBadgeImages, useMobileTenureBadgeImages

// Module 14612 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1394 */;
import AssetRegistryDefault from "AssetRegistry" /* 14613 */;
import _modDef14614 from "module_14614" /* 14614 */;
import _modDef14615 from "module_14615" /* 14615 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 14616 */;
import _modDef14617 from "module_14617" /* 14617 */;
import _modDef14618 from "module_14618" /* 14618 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 14619 */;
import _modDef14620 from "module_14620" /* 14620 */;
import _modDef14621 from "module_14621" /* 14621 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 14622 */;
import _modDef14623 from "module_14623" /* 14623 */;
import _modDef14624 from "module_14624" /* 14624 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 14625 */;
import _modDef14626 from "module_14626" /* 14626 */;
import _modDef14627 from "module_14627" /* 14627 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 14628 */;
import _modDef14629 from "module_14629" /* 14629 */;
import _modDef14630 from "module_14630" /* 14630 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 14631 */;
import _modDef14632 from "module_14632" /* 14632 */;
import _modDef14633 from "module_14633" /* 14633 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 14634 */;
import _modDef14635 from "module_14635" /* 14635 */;
import _modDef14636 from "module_14636" /* 14636 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: AssetRegistryDefault, medium: _modDef14614, large: _modDef14615 };
({ small: AssetRegistryDefault, medium: _modDef14614, large: _modDef14615 });
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: AssetRegistryDefault2, medium: _modDef14617, large: _modDef14618 };
({ small: AssetRegistryDefault2, medium: _modDef14617, large: _modDef14618 });
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: AssetRegistryDefault3, medium: _modDef14620, large: _modDef14621 };
({ small: AssetRegistryDefault3, medium: _modDef14620, large: _modDef14621 });
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: AssetRegistryDefault4, medium: _modDef14623, large: _modDef14624 };
({ small: AssetRegistryDefault4, medium: _modDef14623, large: _modDef14624 });
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: AssetRegistryDefault5, medium: _modDef14626, large: _modDef14627 };
({ small: AssetRegistryDefault5, medium: _modDef14626, large: _modDef14627 });
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: AssetRegistryDefault6, medium: _modDef14629, large: _modDef14630 };
({ small: AssetRegistryDefault6, medium: _modDef14629, large: _modDef14630 });
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: AssetRegistryDefault7, medium: _modDef14632, large: _modDef14633 };
({ small: AssetRegistryDefault7, medium: _modDef14632, large: _modDef14633 });
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: AssetRegistryDefault8, medium: _modDef14635, large: _modDef14636 };
({ small: AssetRegistryDefault8, medium: _modDef14635, large: _modDef14636 });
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
