// Module ID: 9989
// Function ID: 9990
// Name: PremiumFeatureUtils
// Dependencies: [1390, 1071, 1391, 2114, 6572, 9990, 2]
// Exports: getUserMaxFileSize, hasEclairUploadLimit

// Module 9989 (PremiumFeatureUtils)
import PremiumTypeUtils from "PremiumTypeUtils" /* 2114 */;
import NitroFileUploadExperiments from "NitroFileUploadExperiments" /* 6572 */;
import EclairExperiment2 from "EclairExperiment" /* 9990 */;
import OverridePremiumTypeStore from "OverridePremiumTypeStore" /* 1390 */;
import Constants from "Constants" /* 1071 */;
import PremiumConstants from "PremiumConstants" /* 1391 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
let hasOwnProperty;
let metroImportDefault;
let metroRequire;
function getUserMaxFileSize(currentUser) {
  let tmp2;
  if (null == currentUser) {
    tmp2 = _false;
  } else {
    if (currentUser.isStaff()) {
      if (!OverridePremiumTypeStore.hasPremiumTypeOverride(currentUser)) {
        tmp2 = React3;
      }
    }
    if (null != currentUser.premiumType) {
      let tmp5;
      const obj = PremiumTypeUtils;
      if (obj.isPremium(currentUser)) {
        let fileSize;
        if (currentUser.premiumType === metroRequire.TIER_2) {
          const tmp3Result = NitroFileUploadExperiments;
          fileSize = tmp3Result.getNitroFileUploadLimitBytes({ location: "getUserMaxFileSize" });
        } else {
          if (currentUser.premiumType === tmp6.TIER_0) {
            const tmp3Result2 = EclairExperiment2;
            if (tmp3Result2.getIsEclairEnabled("getUserMaxFileSize")) {
              fileSize = hasOwnProperty;
            }
          }
          fileSize = metroImportDefault[currentUser.premiumType].fileSize;
        }
        tmp5 = fileSize;
      }
      tmp2 = tmp5;
    }
    tmp5 = _false;
  }
  return tmp2;
}
({ MAX_ATTACHMENT_SIZE: c3, MAX_STAFF_ATTACHMENT_SIZE: closure_4 } = Constants);
({ MAX_ECLAIR_SIZE: hasOwnProperty, PremiumTypes: metroRequire, PremiumUserLimits: metroImportDefault } = PremiumConstants);
const result = size.fileFinishedImporting("utils/PremiumFeatureUtils.tsx");

export default { getUserMaxFileSize };
export { getUserMaxFileSize };
export function hasEclairUploadLimit(stateFromStores, PremiumUpsellActionSheet) {
  let tmp = null == stateFromStores;
  if (!tmp) {
    const obj = PremiumTypeUtils;
    tmp = !obj.isPremiumExactly(stateFromStores, metroRequire.TIER_0);
  }
  let enabled = !tmp;
  if (enabled) {
    const EclairExperiment = EclairExperiment2.EclairExperiment;
    const obj2 = { location: PremiumUpsellActionSheet };
    enabled = EclairExperiment.getConfig(obj2, { autoTrackExposure: false }).enabled;
  }
  return enabled;
}
