// Module ID: 19925
// Function ID: 19926
// Name: GooglePlayPriceChangeActionSheet
// Dependencies: [19, 17, 2183, 19926, 1071, 5064, 21, 5218, 575, 504, 2178, 6002, 7622, 5736, 1113, 2192, 5750, 2]
// Exports: default

// Module 19925 (GooglePlayPriceChangeActionSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import HelpdeskUtilsDefault from "HelpdeskUtils" /* 2192 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5064 */;
import react from "react" /* 19 */;
import SubscriptionStore from "SubscriptionStore" /* 2183 */;
import GooglePlayPriceChangeStore from "GooglePlayPriceChangeStore" /* 19926 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5218 */;
import size from "module_2" /* 2 */;

let c9;
let metroImportAll;
let obj2;
let obj3;
let obj4;
const View = react_native.View;
const HelpdeskArticles = Constants.HelpdeskArticles;
const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: obj2, textContainer: obj3, header: obj4, body: { textAlign: "center" } };
obj2 = { padding: nativeDefault.space.PX_32, paddingTop: nativeDefault.space.PX_24 };
createStyles = createStyles.createStyles;
obj3 = { marginBottom: nativeDefault.space.PX_24 };
obj4 = { marginBottom: nativeDefault.space.PX_16, alignItems: "center", textAlign: "center" };
let closure_10 = createStyles(obj);
const result = size.fileFinishedImporting("modules/premium/native/google_play_price_changes/GooglePlayPriceChangeActionSheet.tsx");

export default function GooglePlayPriceChangeActionSheet(markAsDismissed) {
  let format;
  let intl;
  let intl3;
  let items2;
  let items3;
  let obj14;
  let obj4;
  let obj8;
  let premiumSubscription;
  let priceChangeRecord;
  let prop;
  markAsDismissed = markAsDismissed.markAsDismissed;
  const tmp = closure_10();
  const items = [GooglePlayPriceChangeStore];
  const obj = markAsDismissed(504);
  const stateFromStores = obj.useStateFromStores(items, () => priceChangeRecord.priceChangeRecord);
  const items1 = [SubscriptionStore];
  const obj2 = markAsDismissed(504);
  const stateFromStores1 = obj2.useStateFromStores(items1, () => premiumSubscription.getPremiumSubscription(true));
  let str;
  if (stateFromStores1 != null) {
    str = stateFromStores1.premiumPlanIdFromItems;
  }
  if (str == null) {
    str = "";
  }
  const tmp2Result = markAsDismissed(2178);
  const tierDisplayNameByPlanId = tmp2Result.getTierDisplayNameByPlanId(str);
  const tmp2Result5 = markAsDismissed(2178);
  const intervalType = tmp2Result5.getInterval(str).intervalType;
  const tmp2Result6 = markAsDismissed(2178);
  const intervalStringAsNoun = tmp2Result6.getIntervalStringAsNoun(intervalType);
  const tmp2Result7 = markAsDismissed(6002);
  const formatPriceResult = tmp2Result7.formatPrice(stateFromStores.oldPrice, stateFromStores.oldCurrency);
  const tmp2Result8 = markAsDismissed(6002);
  const obj3 = { children: closure_9(View, obj4) };
  obj4 = { style: tmp.container, children: items3 };
  const obj5 = { style: tmp.textContainer, children: items2 };
  const formatPriceResult1 = tmp2Result8.formatPrice(stateFromStores.newPrice, stateFromStores.newCurrency);
  const BottomSheet = tmp2(7622).BottomSheet;
  const obj6 = { variant: "heading-xl/semibold", style: tmp.header, children: intl.format(markAsDismissed(1113).t.x0bFvn, { subscriptionName: tierDisplayNameByPlanId }) };
  const Text = tmp2(5736).Text;
  intl = tmp2(1113).intl;
  items2 = [closure_8(Text, obj6), ];
  const obj7 = { variant: "body-md/medium", style: tmp.body, children: format(prop, obj8) };
  const Text2 = tmp2(5736).Text;
  const intl2 = tmp2(1113).intl;
  format = intl2.format;
  obj8 = { subscriptionName: tierDisplayNameByPlanId, changeDate: new Date(stateFromStores.expectedChargeTime), interval: intervalStringAsNoun, newPrice: formatPriceResult1, oldPrice: formatPriceResult, hc_article_url: obj14.getArticleURL(HelpdeskArticles.SUBSCRIPTION_CANCEL) };
  prop = tmp2(1113).t["n+Hrjb"];
  new Date(stateFromStores.expectedChargeTime);
  obj14 = HelpdeskUtilsDefault;
  items2[1] = closure_8(Text2, obj7);
  items3 = [closure_9(View, obj5), ];
  const obj9 = {
    variant: "primary",
    text: intl3.string(markAsDismissed(1113).t.BddRzS),
    onPress() {
      markAsDismissed(ContentDismissActionType.USER_DISMISS);
    }
  };
  const Button = tmp2(5750).Button;
  intl3 = tmp2(1113).intl;
  items3[1] = closure_8(Button, obj9);
  return closure_8(BottomSheet, obj3);
};
