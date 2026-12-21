// Module ID: 14423
// Function ID: 14424
// Name: usePremiumGroupFeaturesTableCardText
// Dependencies: [2187, 2196, 1114, 3846, 1404, 8688, 14424, 504, 2]
// Exports: default

// Module 14423 (usePremiumGroupFeaturesTableCardText)
import get_initialized from "get initialized" /* 504 */;
import user from "user" /* 1404 */;
import _modDef3846 from "module_3846" /* 3846 */;
import PremiumGroupUtils from "PremiumGroupUtils" /* 8688 */;
import usePremiumGroupPrimaryNameDefault from "usePremiumGroupPrimaryName" /* 14424 */;
import SubscriptionStore from "SubscriptionStore" /* 2187 */;
import PremiumGroupConstants from "PremiumGroupConstants" /* 2196 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
({ getPremiumGroupProductName: closure_4, HELP_CENTER_LINK: hasOwnProperty } = PremiumGroupConstants);
const result = size.fileFinishedImporting("modules/premium/premium_group/hooks/usePremiumGroupFeaturesTableCardText.tsx");

export default function usePremiumGroupFeaturesTableCardText(arg0, arg1) {
  let premiumGroupSubscription;
  const obj = { useCachedData: true, fetch: arg0 === user.PremiumSubscriptionGroupRole.MEMBER };
  const tmp4 = usePremiumGroupPrimaryNameDefault(obj);
  const items = [SubscriptionStore];
  const obj2 = get_initialized;
  const stateFromStores = obj2.useStateFromStores(items, () => premiumGroupSubscription.getPremiumGroupSubscription());
  if (arg0 === user.PremiumSubscriptionGroupRole.UNSPECIFIED) {
    return null;
  } else {
    let priceString;
    let format3Result;
    if (arg0 === user.PremiumSubscriptionGroupRole.PRIMARY) {
      const tmpResult = PremiumGroupUtils;
      priceString = tmpResult.getPriceString(stateFromStores, { withIntervals: true });
    } else {
      priceString = null;
      if (null != tmp4) {
        const intl = tmp(1114).intl;
        const format = intl.format;
        const obj3 = { primaryName: tmp4, premiumGroupProductName: React3() };
        const Nu9LNm = tmp3(3846).Nu9LNm;
        priceString = format(Nu9LNm, obj3);
      }
    }
    let str = "...";
    if (null != priceString) {
      str = priceString;
    }
    if (arg0 === user.PremiumSubscriptionGroupRole.PRIMARY) {
      const intl3 = tmp(1114).intl;
      const format3 = intl3.format;
      const obj4 = { helpCenterLink: hasOwnProperty, premiumGroupProductName: React3() };
      const prop = tmp3(3846)["+R/K74"];
      format3Result = format3(prop, obj4);
    } else {
      const intl2 = tmp(1114).intl;
      const format2 = intl2.format;
      const tmp3Result = _modDef3846;
      const obj5 = { helpCenterLink: hasOwnProperty };
      format3Result = format2(arg1 ? tmp3Result["xF+upx"] : tmp3Result.qqfnOm, obj5);
    }
    return { subheaderString: str, bodyString: format3Result };
  }
};
