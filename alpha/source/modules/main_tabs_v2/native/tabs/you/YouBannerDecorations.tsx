// Module ID: 9521
// Function ID: 9522
// Name: YouBannerDecorations
// Dependencies: [19, 17, 2193, 1388, 5000, 1390, 21, 1360, 575, 5154, 9522, 5964, 5186, 4987, 1112, 504, 8696, 8771, 9587, 9588, 9615, 9616, 9619, 9620, 6017, 14334, 14341, 14361, 14363, 8651, 10521, 14343, 5699, 2]
// Exports: getFloatingNavBottomMargin, useHasSettingsBadge

// Module 9521 (YouBannerDecorations)
import nativeDefault from "native" /* 575 */;
import utils_PlatformUtils from "utils/PlatformUtils" /* 1360 */;
import PremiumConstants from "PremiumConstants" /* 1390 */;
import IntlLoaderStore from "IntlLoaderStore" /* 2193 */;
import dismissible_content from "dismissible_content" /* 4987 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5000 */;
import DismissibleContentUnsafeUtils from "DismissibleContentUnsafeUtils" /* 5186 */;
import useTrialOffer from "useTrialOffer" /* 5964 */;
import QuestTypes from "QuestTypes" /* 6017 */;
import PromotionsHooks from "PromotionsHooks" /* 9522 */;
import Tracking from "Tracking" /* 9619 */;
import QuestUtils from "QuestUtils" /* 9620 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import UserStore from "UserStore" /* 1388 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5154 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let c10;
let closure_4;
let hasOwnProperty;
let unpackModuleId;
({ View: closure_4, StyleSheet: hasOwnProperty } = react_native);
const useIntlLoaderStore = IntlLoaderStore.useIntlLoaderStore;
const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
let closure_9 = PremiumConstants.PREMIUM_TIER_2_TRIAL_FOR_EVERYONE_TRIAL_ID;
({ jsx: c10, jsxs: unpackModuleId } = Fragment);
let closure_12 = createStyles.createStyles((arg0, backgroundColor, borderColor) => {
  let PX_24;
  let obj2;
  let obj3;
  let obj5;
  const obj = { containerFloatingWrap: obj2, containerFloatingGradient: obj3, containerFloating: obj5, containerFloatingContent: { maxWidth: "100%", flexDirection: "row" }, endcap: { width: nativeDefault.space.PX_16, flexShrink: 1 }, buttonsFloating: { flexDirection: "row", flexShrink: 1, alignItems: "flex-start", gap: nativeDefault.space.PX_8 } };
  obj2 = { top: undefined, alignItems: "center", paddingHorizontal: nativeDefault.space.PX_16 };
  const merged = Object.assign(hasOwnProperty.absoluteFillObject);
  obj3 = {};
  const merged1 = Object.assign(hasOwnProperty.absoluteFillObject);
  const obj4 = utils_PlatformUtils;
  const isIOSResult = obj4.isIOS();
  const space = nativeDefault.space;
  if (isIOSResult) {
    PX_24 = space.PX_24;
  } else {
    PX_24 = space.PX_4 + arg0;
  }
  obj5 = { marginBottom: PX_24, maxWidth: "100%", paddingVertical: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_8, borderRadius: nativeDefault.radii.lg, backgroundColor, flexDirection: "row", borderColor, borderWidth: 1 };
  const merged2 = Object.assign(tmp2(575).shadows.SHADOW_HIGH);
  ({ width: nativeDefault.space.PX_16, flexShrink: 1 });
  ({ flexDirection: "row", flexShrink: 1, alignItems: "flex-start", gap: nativeDefault.space.PX_8 });
  return obj;
});
const memoResult = react.memo(function YouBannerDecorations(navigateToSettings) {
  let currentUser;
  let found;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let isBadged;
  let items5;
  let items6;
  let navigateToShop;
  let primaryColor;
  let secondaryColor;
  let settingsButtonRef;
  let shopButtonRef;
  let theme;
  navigateToSettings = navigateToSettings.navigateToSettings;
  const navigateToPremium = navigateToSettings.navigateToPremium;
  let num = navigateToSettings.paddingBottom;
  ({ navigateToShop, shopButtonRef, settingsButtonRef } = navigateToSettings);
  if (num === undefined) {
    num = 0;
  }
  dependencyMap = undefined;
  let showBadge;
  let dismissBadge;
  let closure_5;
  let tmp = useIntlLoaderStore((isLoading) => {
    let currentLocale;
    if (!isLoading.isLoading) {
      currentLocale = navigateToSettings(isBadged[14]).intl.currentLocale;
    }
    return currentLocale;
  });
  let obj = navigateToSettings(504);
  const items = [UserStore];
  const stateFromStores = obj.useStateFromStores(items, () => currentUser.getCurrentUser());
  let tmp5 = navigateToPremium;
  let id;
  const tmp6 = navigateToPremium(8696);
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  const tmp6Result = tmp6(id);
  ({ theme, primaryColor, secondaryColor } = tmp5(8771)({ user: stateFromStores, displayProfile: tmp6Result }));
  tmp5(8771)({ user: stateFromStores, displayProfile: tmp6Result });
  const tmp10 = tmp5(9587)({ theme, primaryColor, secondaryColor });
  const gradientProps = tmp10.gradientProps;
  const tmp11 = closure_12(num, tmp10.baseColor, tmp10.borderColor);
  const tmp2Result = navigateToSettings(9522);
  let tmp12 = tmp2Result.useUnseenOutboundPromotions().length > 0;
  const tmp2Result5 = navigateToSettings(5964);
  const tmp14 = null != tmp2Result5.useTrialOffer(closure_9);
  const tmp2Result6 = navigateToSettings(5186);
  let result = tmp2Result6.useIsDismissibleContentDismissed_UNSAFE(tmp2(4987).DismissibleContent.TRIAL_FOR_ALL_2026_SETTINGS_BADGE);
  const tmp13 = closure_9;
  const tmp16 = !result && tmp14;
  if (!tmp12) {
    tmp12 = tmp16;
  }
  dependencyMap = tmp12;
  const tmp17 = tmp5(9588)();
  showBadge = tmp17.showBadge;
  dismissBadge = tmp17.dismissBadge;
  const tmp2Result7 = navigateToSettings(9615);
  const isEligibleForQuests = tmp2Result7.getIsEligibleForQuests();
  const tmp19 = tmp5(9616)("YouBannerDecorations");
  let placement;
  if (tmp19 != null) {
    placement = tmp19.placement;
  }
  const tmp2Result8 = navigateToSettings(5964);
  const tmp21 = null != tmp2Result8.useTrialOffer(tmp13);
  closure_5 = tmp21;
  const items1 = [tmp12, navigateToSettings, tmp21];
  const items2 = [navigateToPremium];
  const callback = showBadge.useCallback(() => {
    const obj = Tracking;
    const obj2 = { isBadged };
    const result = obj.trackYouTabSettingsIconPress(obj2);
    navigateToSettings();
    let tmp5 = closure_5;
    if (tmp5) {
      const tmpResult = DismissibleContentUnsafeUtils;
      tmp5 = !tmpResult.UNSAFE_isDismissibleContentDismissed(tmp(4987).DismissibleContent.TRIAL_FOR_ALL_2026_SETTINGS_BADGE);
    }
    if (tmp5) {
      const tmpResult2 = DismissibleContentUnsafeUtils;
      const result1 = tmpResult2.UNSAFE_markDismissibleContentAsDismissed(tmp(4987).DismissibleContent.TRIAL_FOR_ALL_2026_SETTINGS_BADGE);
    }
  }, items1);
  const items3 = [showBadge, dismissBadge];
  const callback1 = showBadge.useCallback(() => {
    const obj = Tracking;
    const result = obj.trackYouTabNitroIconPress();
    navigateToPremium();
  }, items2);
  let tmp25 = null;
  const callback2 = showBadge.useCallback(() => {
    const tmp = showBadge;
    if (tmp) {
      dismissBadge(ContentDismissActionType.TAKE_ACTION);
    }
    const obj = QuestUtils;
    const obj2 = { fromContent: QuestTypes.QuestContent.USER_PROFILE_HEADER };
    obj.openQuestHome(obj2);
  }, items3);
  if ("you_screen" === placement) {
    tmp25 = closure_10(tmp5(14334), {}, "conjure");
  }
  const items4 = [tmp25, , , , ];
  let tmp27 = null;
  if (isEligibleForQuests) {
    let obj2 = { IconComponent: tmp2(14361).QuestsIcon, accessibilityLabel: intl.string(tmp2(1112).t.JALI2K), onPress: callback2, showRedDot: showBadge };
    const tmp5Result = tmp5(14341);
    intl = tmp2(1112).intl;
    tmp27 = closure_10(tmp5Result, obj2, "quests");
  }
  items4[1] = tmp27;
  items4[2] = closure_10(tmp5(14363), { shopButtonRef, navigateToShop }, "shop");
  const obj3 = { IconComponent: navigateToSettings(8651).NitroWheelIcon, accessibilityLabel: intl2.string(navigateToSettings(1112).t.Ipxkog), label: intl3.string(navigateToSettings(1112).t.Ipxkog), onPress: callback1 };
  const tmp5Result4 = tmp5(14341);
  intl2 = tmp2(1112).intl;
  intl3 = tmp2(1112).intl;
  items4[3] = closure_10(tmp5Result4, obj3, "nitro");
  const obj4 = { ref: settingsButtonRef, IconComponent: navigateToSettings(10521).SettingsIcon, accessibilityLabel: intl4.string(navigateToSettings(1112).t["3D5yo/"]), onPress: callback, showRedDot: tmp12, testID: "you_tab_settings_button" };
  const tmp5Result5 = tmp5(14341);
  intl4 = tmp2(1112).intl;
  items4[4] = closure_10(tmp5Result5, obj4, "settings");
  const obj5 = { style: tmp11.buttonsFloating, pointerEvents: "box-none", children: closure_10(navigateToSettings(14343).YouScreenNavIconMeasurer, { children: found }, tmp) };
  found = items4.filter((item) => null != item);
  const obj6 = { style: tmp11.containerFloatingWrap, pointerEvents: "box-none", children: items5 };
  const obj7 = { style: tmp11.containerFloatingGradient, pointerEvents: "none" };
  const tmp33 = closure_10(dismissBadge, obj5);
  const tmp5Result6 = tmp5(5699);
  const merged = Object.assign(gradientProps);
  items5 = [closure_10(tmp5Result6, obj7), ];
  const obj8 = { style: tmp11.containerFloating, children: items6 };
  items6 = [, , ];
  const obj9 = { style: tmp11.endcap, pointerEvents: "none" };
  items6[0] = closure_10(dismissBadge, obj9);
  const obj10 = { style: tmp11.containerFloatingContent, children: tmp33 };
  items6[1] = closure_10(dismissBadge, obj10);
  const obj11 = { style: tmp11.endcap, pointerEvents: "none" };
  items6[2] = closure_10(dismissBadge, obj11);
  items5[1] = closure_11(dismissBadge, obj8);
  return closure_11(dismissBadge, obj6);
});
let result = size.fileFinishedImporting("modules/main_tabs_v2/native/tabs/you/YouBannerDecorations.tsx");

export default memoResult;
export function getFloatingNavBottomMargin(bottom) {
  let PX_24;
  const obj = utils_PlatformUtils;
  const isIOSResult = obj.isIOS();
  const space = nativeDefault.space;
  if (isIOSResult) {
    PX_24 = space.PX_24;
  } else {
    PX_24 = space.PX_4 + bottom;
  }
  return PX_24;
}
export function useHasSettingsBadge() {
  const obj = PromotionsHooks;
  let tmp = obj.useUnseenOutboundPromotions().length > 0;
  const obj2 = useTrialOffer;
  const tmp2 = null != obj2.useTrialOffer(closure_9);
  const obj3 = DismissibleContentUnsafeUtils;
  const result = obj3.useIsDismissibleContentDismissed_UNSAFE(dismissible_content.DismissibleContent.TRIAL_FOR_ALL_2026_SETTINGS_BADGE);
  const tmp4 = !result && tmp2;
  if (!tmp) {
    tmp = tmp4;
  }
  return tmp;
}
