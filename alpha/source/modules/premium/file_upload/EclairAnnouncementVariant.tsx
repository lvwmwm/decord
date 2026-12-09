// Module ID: 19834
// Function ID: 19835
// Name: EclairAnnouncementVariant
// Dependencies: [1391, 2]
// Exports: getEclairAnnouncementVariant

// Module 19834 (EclairAnnouncementVariant)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import size from "module_2" /* 2 */;

const PremiumTypes = PremiumConstants.PremiumTypes;
const EclairAnnouncementVariant = { SUBSCRIBER: "subscriber", UPSELL: "upsell" };
const result = size.fileFinishedImporting("modules/premium/file_upload/EclairAnnouncementVariant.tsx");

export { EclairAnnouncementVariant };
export function getEclairAnnouncementVariant(currentUser) {
  let tmp = null;
  if (null != currentUser) {
    tmp = null;
    if (currentUser.premiumType !== PremiumTypes.TIER_2) {
      let UPSELL;
      if (currentUser.premiumType === tmp2.TIER_0) {
        UPSELL = obj.SUBSCRIBER;
      } else {
        UPSELL = obj.UPSELL;
      }
      tmp = UPSELL;
    }
  }
  return tmp;
}
