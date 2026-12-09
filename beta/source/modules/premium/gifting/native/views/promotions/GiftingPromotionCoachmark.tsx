// Module ID: 19740
// Function ID: 19741
// Name: GiftingPromotionCoachmark
// Dependencies: [19, 17, 5189, 9561, 1071, 5034, 21, 5188, 575, 504, 10436, 10426, 10437, 5850, 5619, 7612, 7639, 10404, 13900, 5898, 7598, 5906, 10439, 5710, 5724, 12505, 1113, 2]
// Exports: default

// Module 19740 (GiftingPromotionCoachmark)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5034 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import usePreviousDefault from "usePrevious" /* 5850 */;
import LinkingDefault from "Linking" /* 5898 */;
import useAnalyticsLocationsDefault from "useAnalyticsLocations" /* 7612 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7639 */;
import utils_openGiftModal from "utils/openGiftModal" /* 10404 */;
import react_mod from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5189 */;
import PromotionsStore from "PromotionsStore" /* 9561 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5188 */;
import size_mod from "module_2" /* 2 */;

let dependencyMap, importDefault;

let c9;
let closure_12;
let map1;
let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
let obj4;
let size;
let unpackModuleId;
let react = react_mod;
const View = react_native.View;
({ AnalyticsSections: metroImportDefault, AnalyticsObjects: metroImportAll, AnalyticsPages: c9 } = Constants);
const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
({ jsx: unpackModuleId, Fragment: closure_12, jsxs: map1 } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: obj2, textContainer: obj3, text: { textAlign: "center" }, countdownBadge: obj4, imageShared: size };
obj2 = { alignItems: "center", padding: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_24 };
obj4 = { alignSelf: "center", marginTop: nativeDefault.space.PX_24 };
size = { height: 188, width: 335, borderRadius: nativeDefault.radii.sm };
let closure_14 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/premium/gifting/native/views/promotions/GiftingPromotionCoachmark.tsx");

export default function GiftingPromotionCoachmarkActionSheet(arg0) {
  let GiftIcon;
  let closure_1;
  let closure_2;
  let closure_3;
  let coachmarkComponent;
  let intl;
  let items4;
  let items5;
  let items6;
  let items7;
  let markAsDismissed;
  let obj13;
  let obj3;
  let obj5;
  ({ coachmarkComponent, markAsDismissed } = arg0);
  importDefault = undefined;
  dependencyMap = undefined;
  react = undefined;
  let closure_4;
  let analyticsLocations;
  let url;
  let tmp = closure_14();
  let tmp2 = markAsDismissed;
  let obj = markAsDismissed(504);
  const items = [analyticsLocations];
  const stateFromStores = obj.useStateFromStores(items, () => analyticsLocations.useReducedMotion);
  let asset;
  const useThemeAndReducedMotionAwareAssetUrl = markAsDismissed(10436).useThemeAndReducedMotionAwareAssetUrl;
  markAsDismissed(10436);
  if (coachmarkComponent != null) {
    asset = coachmarkComponent.asset;
  }
  const themeAndReducedMotionAwareAssetUrl = useThemeAndReducedMotionAwareAssetUrl(asset);
  const GiftPromotionReminderExperiment = tmp2(10426).GiftPromotionReminderExperiment;
  let enabled = GiftPromotionReminderExperiment.useConfig({ location: "GiftingPromotionCoachmarkActionSheet" }).enabled;
  const items1 = [url];
  const tmp2Result = tmp2(504);
  const stateFromStores1 = tmp2Result.useStateFromStores(items1, () => url.getGiftPromotion());
  let endDate;
  const useTickingFormattedLimitedOfferTimeLeft = tmp2(10437).useTickingFormattedLimitedOfferTimeLeft;
  tmp2(10437);
  if (stateFromStores1 != null) {
    endDate = stateFromStores1.endDate;
  }
  const tickingFormattedLimitedOfferTimeLeft = useTickingFormattedLimitedOfferTimeLeft(endDate);
  importDefault = tmp12;
  const tmp14 = usePreviousDefault(null != stateFromStores1);
  dependencyMap = tmp14;
  react = tmp15;
  const tmp16 = usePreviousDefault(null != tickingFormattedLimitedOfferTimeLeft);
  closure_4 = tmp16;
  const items2 = [tmp16, null != tickingFormattedLimitedOfferTimeLeft, tmp12, tmp14, markAsDismissed];
  const effect = react.useEffect(() => {
    const tmp = closure_2;
    if (tmp) {
      const tmp2 = closure_1;
      if (!tmp2) {
        const obj = ActionSheetActionCreatorsDefault;
        obj.hideActionSheet();
      }
    }
    const tmp6 = closure_4 && !closure_3;
    if (tmp6) {
      const obj2 = ActionSheetActionCreatorsDefault;
      obj2.hideActionSheet();
      markAsDismissed(ContentDismissActionType.AUTO_DISMISS);
    }
  }, items2);
  const tmp18 = useAnalyticsLocationsDefault;
  analyticsLocations = tmp18(AnalyticsLocationDefault.GIFTING_PROMOTION_COACHMARK).analyticsLocations;
  const items3 = [analyticsLocations, markAsDismissed];
  const callback = react.useCallback(() => {
    let obj4;
    const obj = ActionSheetActionCreatorsDefault;
    obj.hideActionSheet();
    markAsDismissed(ContentDismissActionType.TAKE_ACTION);
    const obj3 = { analyticsLocation: obj4, analyticsLocations };
    obj4 = { page: constants.PREMUIM_UPSELL_GIFTING_PROMOTION, section: metroImportDefault.FOOTER, object: metroImportAll.BUTTON_CTA };
    const obj2 = utils_openGiftModal;
    obj2.openGiftModal(obj3);
  }, items3);
  let helpArticle;
  const getHelpArticleLinkProps = tmp2(13900).getHelpArticleLinkProps;
  tmp2(13900);
  if (null != coachmarkComponent) {
    if ("helpArticle" in coachmarkComponent) {
      helpArticle = coachmarkComponent.helpArticle;
    }
  }
  const helpArticleLinkProps = getHelpArticleLinkProps(helpArticle, "");
  url = undefined;
  if (helpArticleLinkProps != null) {
    url = helpArticleLinkProps.url;
  }
  [][0] = url;
  let tmp26Result2 = null;
  if (null != coachmarkComponent) {
    let obj2 = {
      startExpanded: true,
      onDismiss() {
          return markAsDismissed(ContentDismissActionType.USER_DISMISS);
        },
      children: closure_13(closure_4, obj3)
    };
    obj3 = { style: tmp.container, children: items4 };
    let tmp26Result = null != themeAndReducedMotionAwareAssetUrl;
    const BottomSheet = tmp2(7598).BottomSheet;
    if (tmp26Result) {
      let obj4 = { source: obj5, style: tmp.imageShared, enableAnimation: !stateFromStores };
      obj5 = { uri: themeAndReducedMotionAwareAssetUrl };
      tmp26Result = tmp26(tmp13(5906), obj4);
    }
    items4 = [tmp26Result, , , ];
    if (enabled) {
      enabled = null != tickingFormattedLimitedOfferTimeLeft;
    }
    if (enabled) {
      const obj6 = { text: tickingFormattedLimitedOfferTimeLeft, style: tmp.countdownBadge };
      enabled = tmp26(tmp13(10439), obj6);
    }
    items4[1] = enabled;
    const obj7 = { style: tmp.textContainer, children: items5 };
    const obj8 = { style: tmp.text, variant: "heading-xl/semibold", color: "mobile-text-heading-primary", children: coachmarkComponent.header };
    items5 = [closure_11(tmp2(5710).Heading, obj8), ];
    const obj9 = { style: tmp.text, variant: "body-md/normal", color: "text-default", children: items6 };
    items6 = [coachmarkComponent.body, ];
    let tmp27Result = null != helpArticleLinkProps;
    const Text = tmp2(5710).Text;
    if (tmp27Result) {
      const obj10 = { children: items7 };
      const obj11 = { color: "text-link", variant: "body-md/normal", accessibilityRole: "link", onPress: tmp24, children: helpArticleLinkProps.linkText };
      items7 = [" ", closure_11(tmp2(5710).Text, obj11)];
      tmp27Result = tmp27(closure_12, obj10);
    }
    items6[1] = tmp27Result;
    items5[1] = closure_13(Text, obj9);
    items4[2] = closure_13(closure_4, obj7);
    const obj12 = { grow: true, icon: closure_11(GiftIcon, obj13), text: intl.string(tmp2(1113).t.Ve9Ge6), onPress: callback };
    const Button = tmp2(5724).Button;
    obj13 = { size: "sm", color: nativeDefault.colors.WHITE };
    GiftIcon = tmp2(12505).GiftIcon;
    intl = tmp2(1113).intl;
    items4[3] = closure_11(Button, obj12);
    tmp26Result2 = tmp26(BottomSheet, obj2);
  }
  return tmp26Result2;
};
