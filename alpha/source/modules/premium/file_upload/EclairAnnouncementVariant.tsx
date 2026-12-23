// Module ID: 20308
// Function ID: 20309
// Name: EclairAnnouncementVariant
// Dependencies: [1394, 2]
// Exports: getEclairAnnouncementVariant

// Module 20308 (EclairAnnouncementVariant)
import PremiumConstants from "PremiumConstants" /* 1394 */;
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
