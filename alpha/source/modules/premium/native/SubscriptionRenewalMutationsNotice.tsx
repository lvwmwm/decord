// Module ID: 10154
// Function ID: 10155
// Name: SubscriptionRenewalMutationsNotice
// Dependencies: [19, 17, 2174, 21, 5154, 575, 6011, 1187, 1112, 2177, 10155, 2]
// Exports: default

// Module 10154 (SubscriptionRenewalMutationsNotice)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1112 */;
import native from "native" /* 1187 */;
import SubscriptionPlanRecord from "SubscriptionPlanRecord" /* 2174 */;
import PremiumUtilsDefault from "PremiumUtils" /* 2177 */;
import LegacyTokens from "LegacyTokens" /* 6011 */;
import UndoPendingPlanChangeButtonDefault from "UndoPendingPlanChangeButton" /* 10155 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5154 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
let obj4;
let tmp5;
const PremiumUtils = tmp5(2177);
const View = react_native.View;
const isNoneSubscription = SubscriptionPlanRecord.isNoneSubscription;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: obj2, icon: obj3, content: { flex: 1, paddingLeft: 10, marginRight: 15 }, text: obj4 };
obj2 = { padding: 10, marginVertical: 5, marginHorizontal: 15, borderRadius: nativeDefault.radii.xs, display: "flex", flexDirection: "row", justifyContent: "center", backgroundColor: LegacyTokens.DARK_PRIMARY_630_LIGHT_PRIMARY_230 };
createStyles = createStyles.createStyles;
obj3 = { alignSelf: "center", marginLeft: 15, color: LegacyTokens.DARK_PRIMARY_300_LIGHT_PRIMARY_500 };
obj4 = { color: LegacyTokens.DARK_PRIMARY_300_LIGHT_PRIMARY_500 };
let closure_7 = createStyles(obj);
const result = size.fileFinishedImporting("modules/premium/native/SubscriptionRenewalMutationsNotice.tsx");

export default function SubscriptionRenewalMutationsNotice(arg0) {
  let renewalMutations;
  let subscription;
  ({ subscription, renewalMutations } = arg0);
  const tmp = closure_7();
  const obj = { style: tmp.container, children: null };
  const items = [, ];
  const obj2 = { style: tmp.icon };
  items[0] = hasOwnProperty(native.WarningCircle, obj2);
  const obj3 = { style: tmp.content, children: null };
  const obj4 = { style: tmp.text, children: null };
  const LegacyText = native.LegacyText;
  const intl = intl2.intl;
  const format = intl.format;
  if (!subscription.hasExternalPlanChange) {
    let displayName;
    if (!isNoneSubscription(renewalMutations.planId)) {
      const obj5 = PremiumUtilsDefault;
      displayName = obj5.getDisplayName(renewalMutations.planId);
    }
    const obj6 = { planName: displayName, date: subscription.currentPeriodEnd };
    obj4.children = format(tmp7, obj6);
    const items1 = [hasOwnProperty(LegacyText, obj4), ];
    const obj7 = { subscription };
    items1[1] = hasOwnProperty(UndoPendingPlanChangeButtonDefault, obj7);
    obj3.children = items1;
    items[1] = metroRequire(View, obj3);
    obj.children = items;
    return metroRequire(View, obj);
  }
  const tmp5Result = PremiumUtils;
  displayName = tmp5Result.getExternalPlanDisplayName(renewalMutations);
};
