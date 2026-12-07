// Module ID: 10252
// Function ID: 10253
// Name: PremiumPlanWhatYouLoseActionSheet
// Dependencies: [32, 19, 17, 1391, 21, 5186, 575, 5708, 2179, 7610, 10253, 38, 10257, 1113, 10260, 5904, 10015, 10263, 10266, 5617, 7596, 5988, 5722, 10217, 2]
// Exports: default

// Module 10252 (PremiumPlanWhatYouLoseActionSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl9 from "intl" /* 1113 */;
import PremiumConstants from "PremiumConstants" /* 1391 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import Text_Text from "Text/Text" /* 5708 */;
import FastImageDefault from "FastImage" /* 5904 */;
import WhatYouLoseHdVideoImage from "WhatYouLoseHdVideoImage" /* 10015 */;
import PremiumAnalyticsUtils from "PremiumAnalyticsUtils" /* 10217 */;
import WhatYouLoseEmojisImage from "WhatYouLoseEmojisImage" /* 10257 */;
import WhatYouLoseUploadsImage from "WhatYouLoseUploadsImage" /* 10260 */;
import WhatYouLoseBoostImage from "WhatYouLoseBoostImage" /* 10263 */;
import WhatYouLoseProfileImage from "WhatYouLoseProfileImage" /* 10266 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5186 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
function RemoteImage(Image) {
  Image = Image.Image;
  const tmp = closure_9();
  const tmp2 = _slicedToArray(react.useState(false), 2);
  let closure_0 = tmp2[1];
  let imageLoading;
  const tmp3 = metroImportDefault;
  if (!tmp2[0]) {
    imageLoading = tmp.imageLoading;
  }
  const obj = {
    style: imageLoading,
    onLoad() {
      return closure_0(true);
    }
  };
  return tmp3(Image, obj);
}
function WhatYouLoseItem(arg0) {
  let image;
  let items;
  let text;
  ({ image, text } = arg0);
  const tmp = closure_9();
  const obj = { style: tmp.item, children: items };
  items = [image, ];
  const obj2 = { variant: "body-md/medium", style: tmp.itemLabel, children: text };
  items[1] = metroImportDefault(Text_Text.Text, obj2);
  return metroImportAll(View, obj);
}
const View = react_native.View;
const PremiumTypes = PremiumConstants.PremiumTypes;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let createStyles = createStyles_mod;
let obj = { body: { paddingTop: 24, paddingHorizontal: 24 }, title: obj2, subtitle: obj3, item: obj4, imageLoading: obj5, itemLabel: { marginTop: 8 }, footer: { paddingHorizontal: 16 }, button: { marginBottom: 8 }, keepText: obj6 };
obj2 = { marginBottom: 8, color: nativeDefault.colors.MOBILE_TEXT_HEADING_PRIMARY };
createStyles = createStyles.createStyles;
obj3 = { marginBottom: 16, color: nativeDefault.colors.MOBILE_TEXT_HEADING_PRIMARY };
obj4 = { marginBottom: 16, borderRadius: nativeDefault.radii.sm, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST, padding: 16 };
obj5 = { borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
obj6 = { textAlign: "center", paddingVertical: 8, color: nativeDefault.colors.TEXT_SUBTLE };
let closure_9 = createStyles(obj);
let obj7 = { DOWNGRADE: 0, [0]: "DOWNGRADE", CANCEL: 1, [1]: "CANCEL" };
let result = size.fileFinishedImporting("modules/premium/native/PremiumPlanWhatYouLoseActionSheet.tsx");

export default function PremiumPlanWhatYouLoseActionSheet(arg0) {
  let Button;
  let format2Result;
  let intl5;
  let intl6;
  let items2;
  let items3;
  let mode;
  let obj11;
  let stringResult;
  let subscription;
  let tmp2Result;
  let tmp2Result2;
  ({ mode, onContinue: require, subscription } = arg0);
  let premiumTypeFromSubscription;
  let tmp = closure_9();
  let obj = require("PremiumUtils");
  premiumTypeFromSubscription = obj.getPremiumTypeFromSubscription(subscription);
  const analyticsLocations = subscription(premiumTypeFromSubscription[9])().analyticsLocations;
  let obj2 = require("WhatYouLoseProfileTier1");
  const whatYouLoseProfileTier1Source = obj2.useWhatYouLoseProfileTier1Source();
  subscription(premiumTypeFromSubscription[11])(null != premiumTypeFromSubscription, "Expected premium type");
  let items = [premiumTypeFromSubscription, whatYouLoseProfileTier1Source];
  const memo = whatYouLoseProfileTier1Source.useMemo(() => {
    let intl;
    let intl2;
    let intl3;
    let intl4;
    let intl5;
    let intl6;
    let intl7;
    let intl8;
    let obj11;
    let obj12;
    let obj14;
    let obj16;
    let obj3;
    let obj5;
    let obj9;
    if (PremiumTypes.TIER_0 === premiumTypeFromSubscription) {
      const obj2 = { image: metroImportDefault(RemoteImage, obj3), text: intl7.format(intl9.t["0hUHi6"], {}) };
      obj3 = { Image: WhatYouLoseEmojisImage.WhatYouLoseEmojisImage };
      intl7 = intl9.intl;
      const items = [obj2, ];
      const obj4 = { image: metroImportDefault(RemoteImage, obj5), text: intl8.format(intl9.t.wFWO6D, {}) };
      obj5 = { Image: WhatYouLoseUploadsImage.WhatYouLoseUploadsImage };
      intl8 = intl9.intl;
      items[1] = obj4;
      return items;
    } else if (PremiumTypes.TIER_1 === premiumTypeFromSubscription) {
      const obj6 = { image: metroImportDefault(FastImageDefault, obj7), text: intl4.format(intl9.t.xCaYwE, {}) };
      obj7 = { source: whatYouLoseProfileTier1Source };
      intl4 = intl9.intl;
      const items1 = [obj6, , ];
      const obj8 = { image: metroImportDefault(RemoteImage, obj9), text: intl5.format(intl9.t.wK04T1, {}) };
      obj9 = { Image: WhatYouLoseHdVideoImage.WhatYouLoseHdVideoImage };
      intl5 = intl9.intl;
      items1[1] = obj8;
      const obj10 = { image: metroImportDefault(RemoteImage, obj11), text: intl6.format(intl9.t.K4Hv69, {}) };
      obj11 = { Image: WhatYouLoseBoostImage.WhatYouLoseBoostImage };
      intl6 = intl9.intl;
      items1[2] = obj10;
      return items1;
    } else if (PremiumTypes.TIER_2 === premiumTypeFromSubscription) {
      const obj = { image: metroImportDefault(RemoteImage, obj12), text: intl.format(intl9.t["gpqr+n"], {}) };
      obj12 = { Image: WhatYouLoseProfileImage.WhatYouLoseProfileImage };
      intl = intl9.intl;
      const items2 = [obj, , ];
      const obj13 = { image: metroImportDefault(RemoteImage, obj14), text: intl2.format(intl9.t.wRxEDW, {}) };
      obj14 = { Image: WhatYouLoseBoostImage.WhatYouLoseBoostImage };
      intl2 = intl9.intl;
      items2[1] = obj13;
      const obj15 = { image: metroImportDefault(RemoteImage, obj16), text: intl3.format(intl9.t["4WZ7T2"], {}) };
      obj16 = { Image: WhatYouLoseHdVideoImage.WhatYouLoseHdVideoImage };
      intl3 = intl9.intl;
      items2[2] = obj15;
      return items2;
    } else {
      return [];
    }
  }, items);
  const BottomSheet = require("Sheet/BottomSheet").BottomSheet;
  let items1 = [closure_7(subscription(premiumTypeFromSubscription[21]), { premiumType: premiumTypeFromSubscription }), , ];
  let obj3 = { style: tmp.body, children: items2 };
  let obj4 = { variant: "heading-xl/semibold", style: tmp.title, children: stringResult };
  const Text = require("Text/Text").Text;
  const tmp10 = obj7;
  if (mode === obj7.CANCEL) {
    let intl2 = tmp2(tmp3[13]).intl;
    stringResult = intl2.string(tmp2(tmp3[13]).t.PWq8TL);
  } else {
    let intl = tmp2(tmp3[13]).intl;
    stringResult = intl.string(tmp2(tmp3[13]).t["7VcWW0"]);
  }
  items2 = [tmp8(Text, obj4), , ];
  let obj5 = { variant: "body-md/medium", style: tmp.subtitle, children: format2Result };
  const Text2 = tmp2(tmp3[7]).Text;
  if (mode === tmp10.CANCEL) {
    let intl4 = tmp2(tmp3[13]).intl;
    const format2 = intl4.format;
    let obj6 = { subscriptionName: tmp2Result.getPremiumTypeDisplayName(premiumTypeFromSubscription, true) };
    const jh5mUz = tmp2(tmp3[13]).t.jh5mUz;
    tmp2Result = require("PremiumUtils");
    format2Result = format2(jh5mUz, obj6);
  } else {
    let intl3 = tmp2(tmp3[13]).intl;
    const format = intl3.format;
    obj7 = { subscriptionName: tmp2Result2.getPremiumTypeDisplayName(premiumTypeFromSubscription, true) };
    const Qk34Ik = tmp2(tmp3[13]).t.Qk34Ik;
    tmp2Result2 = require("PremiumUtils");
    format2Result = format(Qk34Ik, obj7);
  }
  let obj8 = { children: items1 };
  items2[1] = closure_7(Text2, obj5);
  items2[2] = memo.map((item, index) => {
    const obj = {};
    const merged = Object.assign(item);
    return closure_1_7(WhatYouLoseItem, obj, index);
  });
  items1[1] = closure_8(View, obj3);
  let obj9 = { style: tmp.footer, children: items3 };
  let obj10 = { style: tmp.button, children: tmp8(Button, obj11) };
  obj11 = {
    text: intl5.string(tmp2(tmp3[13]).t["3PatSz"]),
    grow: true,
    onPress() {
      require(PremiumAnalyticsUtils.STEP_ANALYTICS_NAMES[PremiumAnalyticsUtils.CancellationFlowSteps.WHAT_YOU_LOSE]);
      const obj = ActionSheetActionCreatorsDefault;
      obj.hideActionSheet();
    }
  };
  Button = tmp2(tmp3[22]).Button;
  intl5 = tmp2(tmp3[13]).intl;
  items3 = [tmp8(tmp9, obj10), ];
  let obj12 = {
    variant: "body-sm/medium",
    style: tmp.keepText,
    onPress: function onCloseWithTracking() {
      const trackPremiumSubscriptionCancellationFlowStep = PremiumAnalyticsUtils.trackPremiumSubscriptionCancellationFlowStep;
      const obj = { subscription, analyticsLocations, fromStep: PremiumAnalyticsUtils.STEP_ANALYTICS_NAMES[PremiumAnalyticsUtils.CancellationFlowSteps.WHAT_YOU_LOSE], toStep: null };
      const result = trackPremiumSubscriptionCancellationFlowStep(obj);
      const obj2 = ActionSheetActionCreatorsDefault;
      obj2.hideActionSheet();
    },
    children: intl6.string(tmp2(tmp3[13]).t.rzVN6j)
  };
  const Text3 = tmp2(tmp3[7]).Text;
  intl6 = tmp2(tmp3[13]).intl;
  items3[1] = closure_7(Text3, obj12);
  items1[2] = closure_8(View, obj9);
  return closure_8(BottomSheet, obj8);
};
export const WhatYouLoseMode = obj7;
