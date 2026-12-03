// Module ID: 19865
// Function ID: 19866
// Name: GiftingBadgesCoachmarkActionSheet
// Dependencies: [19, 17, 8794, 5000, 21, 5154, 575, 10275, 5581, 5331, 7555, 10276, 5672, 1112, 2999, 5686, 10248, 7596, 5866, 19866, 12339, 504, 8678, 2]
// Exports: default

// Module 19865 (GiftingBadgesCoachmarkActionSheet)
import react_native from "react-native" /* 17 */;
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import _modDef2999 from "module_2999" /* 2999 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5000 */;
import RootNavigationRef from "RootNavigationRef" /* 5331 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import FastImageDefault from "FastImage" /* 5866 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7596 */;
import BadgeId from "BadgeId" /* 8678 */;
import utils_openGiftModal from "utils/openGiftModal" /* 10248 */;
import GiftingBadgeIconDefault from "GiftingBadgeIcon" /* 10276 */;
import _modDef19866 from "module_19866" /* 19866 */;
import react from "react" /* 19 */;
import BadgeDirectoryStore from "BadgeDirectoryStore" /* 8794 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5154 */;
import size_mod from "module_2" /* 2 */;

let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
let size;
function HasBadgeCoachmark(markAsDismissed) {
  let Button;
  let QxRA6w;
  let currentTier;
  let format;
  let formatToPlainString;
  let giftCount;
  let intl3;
  let items2;
  let items3;
  let obj10;
  let obj3;
  let prop;
  let str;
  let tmp7Result;
  markAsDismissed = markAsDismissed.markAsDismissed;
  ({ currentTier, giftCount } = markAsDismissed);
  const tmp = closure_9();
  let obj = markAsDismissed(10275);
  const giftingBadgeTierIconUrl = obj.getGiftingBadgeTierIconUrl(currentTier);
  const items = [markAsDismissed];
  const items1 = [markAsDismissed];
  const callback = react.useCallback(() => {
    const obj = ActionSheetActionCreatorsDefault;
    obj.hideActionSheet();
    markAsDismissed(ContentDismissActionType.TAKE_ACTION);
    const obj2 = RootNavigationRef;
    const rootNavigationRef = obj2.getRootNavigationRef();
    if (rootNavigationRef != null) {
      rootNavigationRef.navigate("you");
    }
  }, items);
  const callback1 = react.useCallback(() => {
    markAsDismissed(ContentDismissActionType.USER_DISMISS);
  }, items1);
  let obj2 = { startExpanded: true, onDismiss: callback1, children: closure_8(View, obj3) };
  const obj4 = { style: tmp.graphicContainer, children: tmp7Result };
  tmp7Result = null != giftingBadgeTierIconUrl;
  obj3 = { style: tmp.container, children: items2 };
  const BottomSheet = markAsDismissed(7555).BottomSheet;
  if (tmp7Result) {
    const obj5 = { icon: giftingBadgeTierIconUrl, size: 120 };
    tmp7Result = tmp7(GiftingBadgeIconDefault, obj5);
  }
  items2 = [closure_7(View, obj4), , ];
  const obj6 = { style: tmp.textContainer, children: items3 };
  const obj7 = { style: tmp.text, variant: "heading-xl/semibold", color: "text-strong", children: format(prop, { tierName: str }) };
  const Text = tmp2(5672).Text;
  const intl = tmp2(1112).intl;
  format = intl.format;
  str = currentTier.name;
  prop = _modDef2999["a+jfuy"];
  if (str == null) {
    str = "";
  }
  items3 = [closure_7(Text, obj7), ];
  const obj8 = { style: tmp.text, variant: "body-sm/medium", color: "text-default", children: formatToPlainString(QxRA6w, { giftCount }) };
  const Text2 = tmp2(5672).Text;
  const intl2 = tmp2(1112).intl;
  formatToPlainString = intl2.formatToPlainString;
  QxRA6w = _modDef2999.QxRA6w;
  if (giftCount == null) {
    giftCount = 0;
  }
  items3[1] = closure_7(Text2, obj8);
  items2[1] = closure_8(View, obj6);
  const obj9 = { style: tmp.footer, children: closure_7(Button, obj10) };
  obj10 = { grow: true, text: intl3.string(markAsDismissed(1112).t.RzWDqY), onPress: callback };
  Button = tmp2(5686).Button;
  intl3 = tmp2(1112).intl;
  items2[2] = closure_7(View, obj9);
  return closure_7(BottomSheet, obj2);
}
function NewBadgeCoachmark(markAsDismissed) {
  let Button;
  let GiftIcon;
  let intl;
  let intl2;
  let intl3;
  let items2;
  let items3;
  let obj10;
  let obj11;
  let obj2;
  let obj4;
  let obj5;
  let tmp4;
  markAsDismissed = markAsDismissed.markAsDismissed;
  const tmp = closure_9();
  let items = [markAsDismissed];
  const items1 = [markAsDismissed];
  const callback = react.useCallback(() => {
    let items;
    const obj = ActionSheetActionCreatorsDefault;
    obj.hideActionSheet();
    markAsDismissed(ContentDismissActionType.TAKE_ACTION);
    const obj2 = { analyticsLocations: items };
    const openGiftModal = utils_openGiftModal.openGiftModal;
    items = [];
    utils_openGiftModal;
    items[0] = AnalyticsLocationDefault.GIFTING_BADGE_COACHMARK;
    openGiftModal(obj2);
  }, items);
  const callback1 = react.useCallback(() => {
    markAsDismissed(ContentDismissActionType.USER_DISMISS);
  }, items1);
  let obj = { startExpanded: true, onDismiss: callback1, children: closure_8(View, obj2) };
  obj2 = { style: tmp.container, children: items2 };
  const obj3 = { style: tmp.graphicContainer, children: closure_7(tmp4, obj4) };
  const BottomSheet = markAsDismissed(7555).BottomSheet;
  obj4 = { source: obj5, style: tmp.newBadgeImage };
  obj5 = { uri: _modDef19866 };
  tmp4 = FastImageDefault;
  items2 = [closure_7(View, obj3), , ];
  const obj6 = { style: tmp.textContainer, children: items3 };
  const obj7 = { style: tmp.text, variant: "heading-xl/semibold", color: "mobile-text-heading-primary", children: intl.string(_modDef2999.Q2RQka) };
  const Text = markAsDismissed(5672).Text;
  intl = markAsDismissed(1112).intl;
  items3 = [closure_7(Text, obj7), ];
  const obj8 = { style: tmp.text, variant: "body-sm/medium", color: "text-muted", children: intl2.string(_modDef2999["3EQnkg"]) };
  const Text2 = markAsDismissed(5672).Text;
  intl2 = markAsDismissed(1112).intl;
  items3[1] = closure_7(Text2, obj8);
  items2[1] = closure_8(View, obj6);
  const obj9 = { style: tmp.footer, children: closure_7(Button, obj10) };
  obj10 = { grow: true, text: intl3.string(_modDef2999.DZnomS), icon: closure_7(GiftIcon, obj11), onPress: callback };
  Button = markAsDismissed(5686).Button;
  intl3 = markAsDismissed(1112).intl;
  obj11 = { size: "sm", color: nativeDefault.colors.CONTROL_PRIMARY_TEXT_DEFAULT };
  GiftIcon = markAsDismissed(12339).GiftIcon;
  items2[2] = closure_7(View, obj9);
  return closure_7(BottomSheet, obj);
}
const View = react_native.View;
const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: obj2, graphicContainer: size, newBadgeImage: { width: "100%", height: "100%", resizeMode: "contain" }, textContainer: obj3, text: { textAlign: "center" }, footer: { width: "100%" } };
obj2 = { alignItems: "center", paddingHorizontal: 20, paddingBottom: 20, gap: nativeDefault.space.PX_24 };
createStyles = createStyles.createStyles;
size = { height: 188, width: 335, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_16 };
obj3 = { gap: nativeDefault.space.PX_8 };
let closure_9 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/premium/gifting/native/views/GiftingBadgesCoachmarkActionSheet.tsx");

export default function GiftingBadgesCoachmarkActionSheet(markAsDismissed) {
  let tmp5;
  markAsDismissed = markAsDismissed.markAsDismissed;
  let obj = get_initialized;
  const items = [BadgeDirectoryStore];
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
    let current;
    const obj = { currentTier: BadgeDirectoryStore.getCurrentTier(BadgeId.BadgeId.GIFTING), giftCount: current };
    const singleRequirementProgress = BadgeDirectoryStore.getSingleRequirementProgress(BadgeId.BadgeId.GIFTING);
    current = undefined;
    if (singleRequirementProgress != null) {
      current = singleRequirementProgress.current;
    }
    return obj;
  });
  const currentTier = stateFromStoresObject.currentTier;
  if (null != currentTier) {
    const obj2 = { markAsDismissed, currentTier, giftCount: tmp2 };
    tmp5 = metroImportDefault(HasBadgeCoachmark, obj2);
  } else {
    const obj3 = { markAsDismissed };
    tmp5 = metroImportDefault(NewBadgeCoachmark, obj3);
  }
  return tmp5;
};
