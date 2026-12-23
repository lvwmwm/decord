// Module ID: 12288
// Function ID: 12289
// Name: GiftSubscriptionRenewalNotice
// Dependencies: [19, 1394, 21, 1114, 2999, 5925, 2]
// Exports: GiftSubscriptionRenewalNotice

// Module 12288 (GiftSubscriptionRenewalNotice)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import PremiumConstants from "PremiumConstants" /* 1394 */;
import _modDef2999 from "module_2999" /* 2999 */;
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
      RdrnRc = _modDef2999.p3wUY4;
    } else {
      RdrnRc = _modDef2999.RdrnRc;
    }
    string(RdrnRc);
    return jsx(tmp8(5925).Text, { variant: "body-md/medium", style: tmp2, children: string(RdrnRc) });
  }
}
