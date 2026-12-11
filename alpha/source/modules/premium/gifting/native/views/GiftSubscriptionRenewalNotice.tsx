// Module ID: 11850
// Function ID: 11851
// Name: GiftSubscriptionRenewalNotice
// Dependencies: [19, 1391, 21, 1113, 2945, 5762, 2]
// Exports: GiftSubscriptionRenewalNotice

// Module 11850 (GiftSubscriptionRenewalNotice)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import PremiumConstants from "PremiumConstants" /* 1391 */;
import _modDef2945 from "module_2945" /* 2945 */;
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
      RdrnRc = _modDef2945.p3wUY4;
    } else {
      RdrnRc = _modDef2945.RdrnRc;
    }
    string(RdrnRc);
    return jsx(tmp8(5762).Text, { variant: "body-md/medium", style: tmp2, children: string(RdrnRc) });
  }
}
