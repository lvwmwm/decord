// Module ID: 10043
// Function ID: 10044
// Name: MobileRoadblockCtaUtils
// Dependencies: [1391, 10044, 1113, 2180, 2]
// Exports: getMobileRoadblockButtonText

// Module 10043 (MobileRoadblockCtaUtils)
import intl2 from "intl" /* 1113 */;
import PremiumConstants from "PremiumConstants" /* 1391 */;
import PremiumUtils from "PremiumUtils" /* 2180 */;
import getTrialCtaOverride from "getTrialCtaOverride" /* 10044 */;
import size from "module_2" /* 2 */;

const PremiumSubscriptionSKUs = PremiumConstants.PremiumSubscriptionSKUs;
let result = size.fileFinishedImporting("modules/premium/roadblocks/native/utils/MobileRoadblockCtaUtils.tsx");

export function getMobileRoadblockButtonText(arg0) {
  let discountOffer;
  let subscriptionTier;
  let trialOffer;
  ({ subscriptionTier, trialOffer, discountOffer } = arg0);
  let isReferralTrial;
  if (trialOffer != null) {
    isReferralTrial = trialOffer.isReferralTrial;
  }
  if (true === isReferralTrial) {
    const obj4 = getTrialCtaOverride;
    return obj4.getTrialCtaOverride(trialOffer, subscriptionTier);
  } else if (subscriptionTier !== PremiumSubscriptionSKUs.TIER_2) {
    return null;
  } else if (null != discountOffer) {
    const intl = intl2.intl;
    const obj3 = { percent: discountOffer.discount.amount };
    return intl.formatToPlainString(intl2.t.bkQ4bH, obj3);
  } else {
    let subscriptionTrial;
    if (trialOffer != null) {
      subscriptionTrial = trialOffer.subscriptionTrial;
    }
    let result = null;
    if (null != subscriptionTrial) {
      result = null;
      if (subscriptionTrial.skuId === subscriptionTier) {
        const obj6 = { intervalType: null, intervalCount: null };
        ({ interval: obj2.intervalType, intervalCount: obj2.intervalCount } = subscriptionTrial);
        const obj = PremiumUtils;
        result = obj.formatTrialCtaIntervalDuration(obj6);
      }
    }
    return result;
  }
}
