// Module ID: 11974
// Function ID: 11975
// Name: GiftSubscriptionRenewalNotice
// Dependencies: [19, 1393, 21, 1114, 2964, 5855, 2]
// Exports: GiftSubscriptionRenewalNotice

// Module 11974 (GiftSubscriptionRenewalNotice)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import PremiumConstants from "PremiumConstants" /* 1393 */;
import _modDef2964 from "module_2964" /* 2964 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const SubscriptionIntervalTypes = PremiumConstants.SubscriptionIntervalTypes;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/premium/gifting/native/views/GiftSubscriptionRenewalNotice.tsx");

export function GiftSubscriptionRenewalNotice(renews) {
  if (false === renews.renews) {
    return null;
  } else {
    let RdrnRc;
    const intl = intl2.intl;
    const string = intl.string;
    const tmp8 = require;
    if (tmp === SubscriptionIntervalTypes.MONTH) {
      RdrnRc = _modDef2964.p3wUY4;
    } else {
      RdrnRc = _modDef2964.RdrnRc;
    }
    string(RdrnRc);
    return jsx(tmp8(5855).Text, { variant: "body-md/medium", style: tmp2, children: string(RdrnRc) });
  }
}
