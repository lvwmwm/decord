// Module ID: 17650
// Function ID: 17651
// Name: PremiumMarketingMomentActionSheet
// Dependencies: [19, 17, 5219, 1071, 5064, 21, 5218, 575, 1244, 504, 7634, 572, 10263, 5743, 1266, 7620, 6542, 8904, 5930, 5736, 5922, 10005, 1113, 2]
// Exports: default

// Module 17650 (PremiumMarketingMomentActionSheet)
import react_native from "react-native" /* 17 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import SentryUtilsDefault from "SentryUtils" /* 1244 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5064 */;
import LinkingDefault from "Linking" /* 5922 */;
import PremiumMarketingButtonActions from "PremiumMarketingButtonActions" /* 10263 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5219 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5218 */;
import size_mod from "module_2" /* 2 */;

let c9;
let metroImportAll;
let obj2;
let obj3;
let obj4;
let size;
let size1;
function PremiumMarketingMomentActionSheetContent(markAsDismissed) {
  let buttonCopy;
  let componentId;
  let componentType;
  let copy;
  let items4;
  let items5;
  let obj5;
  let obj7;
  let obj9;
  let promotionId;
  let tmp15Result;
  let tmp5Result2;
  markAsDismissed = markAsDismissed.markAsDismissed;
  const bottomSheetData = markAsDismissed.bottomSheetData;
  ({ copy, promotionId } = markAsDismissed);
  let helpArticleLink;
  ({ componentId, componentType } = markAsDismissed);
  const tmp = closure_10();
  const tmp3 = promotionId;
  let obj = markAsDismissed(promotionId[9]);
  const items = [helpArticleLink];
  const stateFromStores = obj.useStateFromStores(items, () => helpArticleLink.useReducedMotion);
  const analyticsLocations = bottomSheetData(promotionId[10])().analyticsLocations;
  let obj2 = analyticsLocations;
  const items1 = [markAsDismissed, promotionId];
  const callback = analyticsLocations.useCallback((arg0) => {
    markAsDismissed(arg0);
    const obj = DispatcherDefault;
    const obj2 = { type: "PREMIUM_MARKETING_ANNOUNCEMENT_MODAL_DISMISSED", promotionId };
    obj.dispatch(obj2);
  }, items1);
  let button = bottomSheetData.button;
  let buttonAction;
  const useCallback = analyticsLocations.useCallback;
  if (button != null) {
    buttonAction = button.buttonAction;
  }
  const items2 = [buttonAction, , , , , ];
  let button2 = bottomSheetData.button;
  let value;
  if (button2 != null) {
    const iter = button2.navigableStorefrontApplicationId;
    if (iter != null) {
      value = iter.value;
    }
  }
  items2[1] = value;
  let button3 = bottomSheetData.button;
  let value2;
  if (button3 != null) {
    const iter2 = button3.shopCollectionId;
    if (iter2 != null) {
      value2 = iter2.value;
    }
  }
  items2[2] = value2;
  let button4 = bottomSheetData.button;
  let giftModalDestination;
  if (button4 != null) {
    giftModalDestination = button4.giftModalDestination;
  }
  items2[3] = giftModalDestination;
  items2[4] = callback;
  items2[5] = analyticsLocations;
  const items3 = [callback];
  const callback1 = useCallback(() => {
    let giftModalDestination;
    let value;
    let value2;
    callback(ContentDismissActionType.PRIMARY);
    const button = bottomSheetData.button;
    let buttonAction;
    const getButtonActionHandler = PremiumMarketingButtonActions.getButtonActionHandler;
    if (button != null) {
      buttonAction = button.buttonAction;
    }
    const button2 = tmp3.button;
    const obj = { buttonAction, applicationId: value, shopCollectionId: value2, giftModalDestination, analyticsLocations, analyticsPage: AnalyticsPages.PREMIUM_MARKETING_MOMENT_ACTION_SHEET };
    value = undefined;
    if (button2 != null) {
      if (button2.navigableStorefrontApplicationId != null) {
        value = iter.value;
      }
    }
    const button3 = tmp3.button;
    value2 = undefined;
    if (button3 != null) {
      if (button3.shopCollectionId != null) {
        value2 = iter2.value;
      }
    }
    const button4 = tmp3.button;
    giftModalDestination = undefined;
    if (button4 != null) {
      giftModalDestination = button4.giftModalDestination;
    }
    getButtonActionHandler(obj)();
  }, items2);
  const callback2 = obj2.useCallback(() => {
    callback(ContentDismissActionType.USER_DISMISS);
  }, items3);
  const obj3 = { type: markAsDismissed(tmp3[14]).ImpressionTypes.HALFSHEET, name: markAsDismissed(tmp3[14]).ImpressionNames.PREMIUM_MARKETING_COMPONENT, properties: { component_type: componentType, component_id: componentId, dismissible_content: bottomSheetData.dismissibleContent, promotion_id: promotionId } };
  const tmp5Result = bottomSheetData(tmp3[13]);
  tmp5Result(obj3);
  helpArticleLink = copy.helpArticleLink;
  const obj4 = { onDismiss: callback2, children: closure_9(callback, obj5) };
  obj5 = { style: tmp.container, children: items4 };
  const BottomSheet = tmp2(tmp3[15]).BottomSheet;
  const obj6 = { uri: bottomSheetData.assetUrl };
  const tmp2Result = markAsDismissed(tmp3[16]);
  if (tmp2Result.getFile(obj6).isVideo) {
    size = { src: obj7, style: tmp.video, muted: true, height: 188, width: 335, paused: stateFromStores, resizeMode: "contain" };
    obj7 = { videoURI: null, uri: null };
    ({ assetUrl: obj11.videoURI, assetUrl: obj11.uri } = bottomSheetData);
    tmp15Result = tmp15(tmp5(tmp3[17]), size);
  } else {
    const obj8 = { source: obj9, style: tmp.image, resizeMode: "contain" };
    obj9 = { uri: bottomSheetData.assetUrl };
    tmp15Result = tmp15(tmp5(tmp3[18]), obj8);
  }
  items4 = [tmp15Result, , , ];
  const obj10 = { style: tmp.header, color: "mobile-text-heading-primary", variant: "heading-lg/semibold", children: copy.header };
  items4[1] = closure_8(markAsDismissed(tmp3[19]).Text, obj10);
  const obj12 = { style: tmp.body, color: "text-default", variant: "body-sm/normal", children: items5 };
  items5 = [copy.body, " ", ];
  let tmp15Result2 = null != helpArticleLink;
  const Text = tmp2(tmp3[19]).Text;
  if (tmp15Result2) {
    const obj13 = {
      color: "text-link",
      variant: "body-sm/normal",
      accessibilityRole: "link",
      onPress() {
          const obj = LinkingDefault;
          return obj.openURL(helpArticleLink.url);
        },
      children: helpArticleLink.linkText
    };
    tmp15Result2 = tmp15(tmp2(tmp3[19]).Text, obj13);
  }
  items5[2] = tmp15Result2;
  items4[2] = closure_9(Text, obj12);
  const obj14 = { style: tmp.buttonContainer, children: closure_8(tmp5Result2, { text: buttonCopy, onPress: callback1 }) };
  buttonCopy = copy.buttonCopy;
  tmp5Result2 = bottomSheetData(tmp3[21]);
  if (buttonCopy == null) {
    const intl = tmp2(tmp3[22]).intl;
    buttonCopy = intl.string(tmp2(tmp3[22]).t.J61px0);
  }
  items4[3] = closure_8(callback, obj14);
  return closure_8(BottomSheet, obj4);
}
const View = react_native.View;
const AnalyticsPages = Constants.AnalyticsPages;
const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: obj2, buttonContainer: size, header: obj3, body: { textAlign: "center" }, image: size1, video: obj4 };
obj2 = { display: "flex", flexDirection: "column", alignItems: "center", paddingVertical: 12, paddingHorizontal: 20, borderRadius: nativeDefault.radii.lg };
createStyles = createStyles.createStyles;
size = { marginTop: nativeDefault.space.PX_24, width: 335, height: 48 };
obj3 = { marginBottom: nativeDefault.space.PX_8, textAlign: "center" };
size1 = { height: 188, width: 335, borderRadius: nativeDefault.radii.md, marginBottom: nativeDefault.space.PX_24 };
obj4 = { borderRadius: nativeDefault.radii.md, marginBottom: nativeDefault.space.PX_24 };
let closure_10 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/premium/promotions/native/PremiumMarketingMomentActionSheet.tsx");

export default function PremiumMarketingMomentActionSheet(componentId) {
  let bottomSheetData;
  let copy;
  let markAsDismissed;
  ({ bottomSheetData, copy, markAsDismissed } = componentId);
  componentId = componentId.componentId;
  const componentType = componentId.componentType;
  const promotionId = componentId.promotionId;
  const merged = Object.assign(componentId, Object.assign({ bottomSheetData: 0, copy: 0, markAsDismissed: 0, componentId: 0, componentType: 0, promotionId: 0 }));
  let closure_4 = tmp2;
  const hasBottomSheetData = tmp3;
  const hasCopy = tmp4;
  const items = [tmp2, markAsDismissed, componentId, componentType, promotionId, tmp3, tmp4];
  const effect = promotionId.useEffect(() => {
    let obj3;
    const tmp = closure_4;
    if (tmp) {
      const obj2 = { tags: { feature: "premium_marketing_moment" }, extra: obj3 };
      obj3 = { componentId, componentType, promotionId, hasBottomSheetData, hasCopy };
      const obj = SentryUtilsDefault;
      obj.captureMessage("PremiumMarketingMomentActionSheet: opened without bottomSheetData or copy", obj2, "error");
      markAsDismissed(ContentDismissActionType.AUTO_DISMISS);
    }
  }, items);
  let tmp6 = null;
  if (null != bottomSheetData) {
    tmp6 = null;
    if (null != copy) {
      let obj = { componentId, componentType, promotionId, markAsDismissed, bottomSheetData, copy };
      const merged1 = Object.assign(merged);
      tmp6 = closure_8(PremiumMarketingMomentActionSheetContent, obj);
    }
  }
  return tmp6;
};
