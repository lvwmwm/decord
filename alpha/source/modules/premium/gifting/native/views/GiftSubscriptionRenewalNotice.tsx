// Module ID: 11943
// Function ID: 11944
// Name: GiftSubscriptionRenewalNotice
// Dependencies: [19, 1392, 21, 1114, 2953, 5831, 2]
// Exports: GiftSubscriptionRenewalNotice

// Module 11943 (GiftSubscriptionRenewalNotice)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import PremiumConstants from "PremiumConstants" /* 1392 */;
import _modDef2953 from "module_2953" /* 2953 */;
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
      RdrnRc = _modDef2953.p3wUY4;
    } else {
      RdrnRc = _modDef2953.RdrnRc;
    }
    string(RdrnRc);
    return jsx(tmp8(5831).Text, { variant: "body-md/medium", style: tmp2, children: string(RdrnRc) });
  }
}
