// Module ID: 14386
// Function ID: 14387
// Name: PremiumMarketingPage
// Dependencies: [32, 19, 17, 1391, 1071, 5146, 21, 5299, 575, 6170, 14387, 14370, 14371, 1508, 7734, 14380, 1636, 14388, 14389, 7761, 1661, 10500, 9715, 7830, 5135, 5136, 14390, 1114, 13612, 2182, 504, 6120, 8700, 14391, 14392, 10504, 14395, 10208, 14400, 14413, 14430, 7434, 1259, 14433, 2]
// Exports: default

// Module 14386 (PremiumMarketingPage)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1636 */;
import PremiumUtilsDefault from "PremiumUtils" /* 2182 */;
import dismissible_content from "dismissible_content" /* 5135 */;
import DismissibleContentUtils from "DismissibleContentUtils" /* 5136 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5146 */;
import LegacyTokens from "LegacyTokens" /* 6170 */;
import useAnalyticsLocationsDefault from "useAnalyticsLocations" /* 7734 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7761 */;
import DismissibleContentUnsafeUtils from "DismissibleContentUnsafeUtils" /* 7830 */;
import MarketingPageBannerTileDefault from "MarketingPageBannerTile" /* 10504 */;
import NitroMobileRefreshExperiment from "NitroMobileRefreshExperiment" /* 14387 */;
import PremiumMarketingFloatingSubscribeExperimentDefault from "PremiumMarketingFloatingSubscribeExperiment" /* 14388 */;
import usePremiumMarketingSectionImpressionDefault from "usePremiumMarketingSectionImpression" /* 14389 */;
import PlanSelectHeaderDefault from "PlanSelectHeader" /* 14391 */;
import HeaderDefault from "Header" /* 14392 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import UserStore from "UserStore" /* 1391 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

let navigation, set;

let c10;
let closure_12;
let hasOwnProperty;
let items;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let unpackModuleId;
function NitroMobileRefreshGate(children) {
  children = children.children;
  const obj = NitroMobileRefreshExperiment;
  const obj2 = { children: children(obj.useIsNitroMobileRefreshEnabled("PremiumMarketingPage")) };
  return unpackModuleId(authStore, obj2);
}
({ View: hasOwnProperty, ScrollView: metroRequire } = react_native);
const AnalyticEvents = Constants.AnalyticEvents;
const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
({ Fragment: c10, jsx: unpackModuleId, jsxs: closure_12 } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: { display: "flex" }, scrollContainer: { flexDirection: "column", alignItems: "center", marginTop: 16 }, arrowIcon: obj2, backButton: obj3, sectionWithTopMargin: { marginTop: 48 }, sectionWithPadding: { paddingHorizontal: 12 }, planSelectCardsSection: obj4, sectionWidth: { maxWidth: 464 }, accountCreditContainer: { width: "100%" }, accountCreditContainerWithSpacing: { marginTop: 24, marginBottom: 20 }, themedBackground: obj5, backButtonBackground: obj6 };
obj2 = { tintColor: nativeDefault.colors.TEXT_DEFAULT };
createStyles = createStyles.createStyles;
obj3 = { transform: items, position: "absolute", left: 16 };
items = [{ scaleX: -1 }];
obj4 = { paddingHorizontal: nativeDefault.space.PX_16 };
obj5 = { backgroundColor: LegacyTokens.DARK_PRIMARY_700_LIGHT_WHITE_500 };
obj6 = { backgroundColor: LegacyTokens.TIER_0_MARKETING_PAGE_BACK_BUTTON_BG };
let closure_13 = createStyles(obj);
let result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumMarketingPage.tsx");

export default function PremiumMarketingPage(userHasSubscription) {
  let _undefined;
  let applicationId;
  let c11;
  let c12;
  let children;
  let closure_5;
  let closure_6;
  let entitlements;
  let intl;
  let isFullScreenPresentation;
  let items6;
  let onClose;
  let onPaymentDismiss;
  let onPaymentSuccess;
  userHasSubscription = userHasSubscription.userHasSubscription;
  ({ subscriptionDetails: importDefault, billingInfo: dependencyMap, accountCredit: _slicedToArray, applicationId: react, onClose, premiumFeatureCardOrder: closure_5, entitlements, onPaymentSuccess: closure_6, onPaymentDismiss: UserStore, isFullScreenPresentation } = userHasSubscription);
  if (isFullScreenPresentation === undefined) {
    isFullScreenPresentation = false;
  }
  c11 = undefined;
  c12 = undefined;
  let bottom;
  let enabled;
  let showAfterLastCard;
  let closure_16;
  let ref;
  let ref2;
  let ref3;
  let ref4;
  let ref5;
  let ref6;
  let closure_23;
  let closure_24;
  let callback;
  let sharedValue;
  let onLayout;
  let onFirstCardLayout;
  let onLayout2;
  let promotionMarketingSurface;
  onClose = undefined;
  let closure_32;
  let c33;
  let flag;
  let surface;
  let tmp = userHasSubscription;
  let tmp2 = dependencyMap;
  let obj = userHasSubscription(14370);
  const commonTriggerPoint = obj.useCommonTriggerPoint(userHasSubscription(14371).OpenNitroTriggerPoint);
  let tmp4 = bottom();
  let closure_8 = tmp4;
  let obj2 = userHasSubscription(1508);
  navigation = obj2.useNavigation();
  const analyticsLocations = useAnalyticsLocationsDefault().analyticsLocations;
  let obj3 = react;
  [c11, c12] = _slicedToArray(react.useState(false), 2);
  const tmp7 = _slicedToArray(react.useState(false), 2);
  let obj4 = userHasSubscription(14380);
  let top = obj4.useYouBarSettingsCustomHeaderPaddingTop();
  const rect = useSafeAreaInsetsDefault();
  bottom = rect.bottom;
  if (isFullScreenPresentation) {
    top = rect.top;
  }
  const tmp6Result = PremiumMarketingFloatingSubscribeExperimentDefault;
  const config = tmp6Result.useConfig({ location: "PremiumMarketingPage" });
  enabled = config.enabled;
  showAfterLastCard = config.showAfterLastCard;
  let tmp9 = !userHasSubscription && enabled;
  closure_16 = tmp9;
  ref = obj3.useRef(0);
  ref2 = obj3.useRef(0);
  ref3 = obj3.useRef(0);
  ref4 = obj3.useRef(0);
  ref5 = obj3.useRef(0);
  ref6 = obj3.useRef(0);
  const tmp6Result4 = usePremiumMarketingSectionImpressionDefault;
  const tmp6Result1Result = tmp6Result4(AnalyticsLocationDefault.PREMIUM_MARKETING_TIER_CARD);
  closure_23 = tmp6Result1Result;
  const tmp6Result5 = usePremiumMarketingSectionImpressionDefault;
  const tmp6Result2Result = tmp6Result5(AnalyticsLocationDefault.PREMIUM_MARKETING_PLAN_COMPARISON);
  closure_24 = tmp6Result2Result;
  let items = [tmp6Result1Result, tmp6Result2Result];
  callback = obj3.useCallback((arg0) => {
    const current = ref.current;
    const current2 = ref3.current;
    let tmp2 = current2 > 0;
    const tmp = closure_23;
    if (tmp2) {
      tmp2 = arg0 >= current + 0.1 * (current2 - current);
    }
    tmp(tmp2);
    const current3 = ref5.current;
    const current4 = ref6.current;
    let tmp5 = current4 > 0;
    const tmp4 = closure_24;
    if (tmp5) {
      tmp5 = arg0 >= current3 + 0.1 * (current4 - current3);
    }
    tmp4(tmp5);
  }, items);
  const tmpResult = tmp(1661);
  sharedValue = tmpResult.useSharedValue(false);
  let items1 = [callback];
  onLayout = obj3.useCallback((nativeEvent) => {
    const layout = nativeEvent.nativeEvent.layout;
    const y = layout.y;
    ref.current = y;
    ref3.current = y + layout.height;
    callback(ref4.current);
  }, items1);
  onFirstCardLayout = obj3.useCallback((nativeEvent) => {
    ref2.current = nativeEvent.nativeEvent.layout.y + nativeEvent.nativeEvent.layout.height;
  }, []);
  let items2 = [callback];
  onLayout2 = obj3.useCallback((nativeEvent) => {
    const layout = nativeEvent.nativeEvent.layout;
    const y = layout.y;
    ref5.current = y;
    ref6.current = y + layout.height;
    callback(ref4.current);
  }, items2);
  let items3 = [callback];
  let items4 = [navigation, userHasSubscription];
  const callback1 = obj3.useCallback((nativeEvent) => {
    ref4.current = nativeEvent.nativeEvent.layout.height;
    callback(ref4.current);
  }, items3);
  const layoutEffect = obj3.useLayoutEffect(() => {
    const obj = { headerShown: userHasSubscription };
    navigation.setOptions(obj);
  }, items4);
  const tmpResult6 = tmp(10500);
  promotionMarketingSurface = tmpResult6.usePromotionMarketingSurface(tmp(9715).MarketingSurfaceType.PREMIUM_TAB);
  let items5 = [promotionMarketingSurface];
  const effect = obj3.useEffect(() => {
    let isDismissed = null == promotionMarketingSurface;
    if (!isDismissed) {
      const obj = DismissibleContentUnsafeUtils;
      isDismissed = obj.UNSAFE_isSnowflakeBoundDismissibleContentDismissed(dismissible_content.DismissibleContent.PREMIUM_TAB_MARKETING_MOMENT_OFFER_BADGE, tmp.promotionId).isDismissed;
    }
    if (!isDismissed) {
      const obj3 = { dismissAction: ContentDismissActionType.AUTO_DISMISS };
      const obj2 = DismissibleContentUtils;
      const result = obj2.markSnowflakeBoundDismissibleContentAsDismissed(dismissible_content.DismissibleContent.PREMIUM_TAB_MARKETING_MOMENT_OFFER_BADGE, tmp.promotionId, obj3);
    }
  }, items5);
  if (onClose == null) {
    onClose = () => navigation.pop();
  }
  let tmp20 = !userHasSubscription;
  if (tmp20) {
    let tmp21 = c11;
    const obj5 = {
      style: items6,
      accessibilityLabel: intl.string(tmp(1114).t["13/7kX"]),
      source: tmp6(13612),
      size: tmp(14390).CircularIconButton.Sizes.MEDIUM_32,
      iconStyle: tmp4.arrowIcon,
      onPress() {
          return onClose();
        }
    };
    items6 = [, ];
    ({ backButton: arr7[0], backButtonBackground: arr7[1] } = tmp4);
    const CircularIconButton = tmp(14390).CircularIconButton;
    intl = tmp(1114).intl;
    tmp20 = c11(CircularIconButton, obj5);
  }
  closure_32 = tmp20;
  let hasAccountCreditResult = null != entitlements;
  if (hasAccountCreditResult) {
    const tmp6Result6 = PremiumUtilsDefault;
    hasAccountCreditResult = tmp6Result6.hasAccountCredit(entitlements);
  }
  c33 = hasAccountCreditResult;
  let items7 = [UserStore];
  const tmpResult7 = tmp(504);
  const stateFromStores = tmpResult7.useStateFromStores(items7, () => UserStore.getCurrentUser());
  flag = undefined;
  if (stateFromStores != null) {
    flag = stateFromStores.isFractionalPremiumWithNoStandardSub();
  }
  if (flag == null) {
    flag = false;
  }
  const tmpResult8 = tmp(10500);
  surface = tmpResult8.usePromotionMarketingSurface(tmp(9715).MarketingSurfaceType.MARKETING_PAGE_BANNER);
  const tmpResult9 = tmp(6120);
  const premiumTrialOffer = tmpResult9.usePremiumTrialOffer();
  let items8 = [, , ];
  ({ container: arr9[0], themedBackground: arr9[1] } = tmp4);
  let num = 0;
  const tmpResult10 = tmp(8700);
  const premiumDiscountOffer = tmpResult10.usePremiumDiscountOffer();
  let tmp25 = c12;
  const tmp26 = order;
  if (!userHasSubscription) {
    num = top;
  }
  function renderScrollContent(arg0) {
    let items2;
    let items3;
    let items4;
    let items5;
    let items6;
    let items7;
    let tmp29Result;
    let tmp3;
    let tmp32;
    let tmp40;
    let tmp42;
    let tmp54;
    const tmp = authStore2;
    const tmp2 = authStore;
    if (arg0) {
      const obj = { style: closure_8.sectionWidth, onBack: onClose };
      tmp3 = unpackModuleId(PlanSelectHeaderDefault, obj);
    } else {
      tmp3 = closure_32;
    }
    const items = [tmp3, importDefault, dependencyMap, , , , , , , ];
    let tmp9 = null;
    if (c33) {
      const items1 = [closure_8.accountCreditContainer, ];
      const obj2 = { style: items1, children: _slicedToArray };
      items1[1] = userHasSubscription ? {} : closure_8.accountCreditContainerWithSpacing;
      tmp9 = unpackModuleId(hasOwnProperty, obj2);
    }
    items[3] = tmp9;
    let tmp13Result = null;
    if (!arg0) {
      let sectionWithTopMargin;
      const tmp13 = unpackModuleId;
      const tmp16 = HeaderDefault;
      if (userHasSubscription) {
        sectionWithTopMargin = closure_8.sectionWithTopMargin;
      } else {
        sectionWithTopMargin = {};
      }
      const obj3 = { style: items2 };
      items2 = [sectionWithTopMargin, closure_8.sectionWidth];
      tmp13Result = tmp13(tmp16, obj3);
    }
    items[4] = tmp13Result;
    let tmp21 = null != surface;
    if (tmp21) {
      const obj4 = { style: items3, bannerFields: surface.surface, analyticsPage: "Marketing Page Banner Tile", onPaymentSuccess, onPaymentDismiss: UserStore, componentId: null, componentType: null, promotionId: null };
      items3 = [, , ];
      ({ sectionWithPadding: arr4[0], sectionWidth: arr4[1] } = closure_8);
      const obj6 = { marginBottom: nativeDefault.space.PX_24 };
      items3[2] = obj6;
      ({ id: obj5.componentId, componentType: obj5.componentType, promotionId: obj5.promotionId } = surface);
      const tmp25 = MarketingPageBannerTileDefault;
      tmp21 = unpackModuleId(tmp25, obj4);
    }
    items[5] = tmp21;
    if (arg0) {
      const obj7 = { style: items4, order, applicationId: react, onPaymentSuccess, onPaymentDismiss: UserStore, onLayout, onFirstCardLayout };
      items4 = [, ];
      ({ planSelectCardsSection: arr6[0], sectionWidth: arr6[1] } = closure_8);
      tmp29Result = tmp29(tmp30(14395), obj7);
      tmp40 = tmp29;
      tmp42 = tmp30;
      tmp32 = closure_8;
    } else {
      tmp32 = closure_8;
      const obj8 = { style: items5, order, applicationId: react, onPaymentSuccess, onPaymentDismiss: UserStore, onLayout, onFirstCardLayout };
      items5 = [, ];
      ({ sectionWithPadding: arr5[0], sectionWidth: arr5[1] } = closure_8);
      tmp29Result = tmp29(tmp30(10208), obj8);
      tmp40 = tmp29;
      tmp42 = tmp30;
    }
    items[6] = tmp29Result;
    const obj9 = { style: items6 };
    items6 = [, ];
    ({ sectionWithTopMargin: arr7[0], sectionWidth: arr7[1] } = tmp32);
    items[7] = tmp40(tmp42(14400), obj9);
    const obj10 = { style: items7, isFractionalOnly: flag, onLayout: onLayout2 };
    items7 = [, , ];
    ({ sectionWithTopMargin: arr8[0], sectionWithPadding: arr8[1], sectionWidth: arr8[2] } = tmp32);
    items[8] = tmp40(tmp42(14413), obj10);
    const items8 = [, , , ];
    ({ sectionWithTopMargin: arr9[0], sectionWithPadding: arr9[1], sectionWidth: arr9[2] } = tmp32);
    let tmp51 = null;
    const tmp42Result = tmp42(14430);
    if (closure_16) {
      const _Math = Math;
      tmp51 = { marginBottom: Math.max(bottom, tmp42(575).space.PX_16) + 48 };
      const obj11 = { marginBottom: Math.max(bottom, tmp42(575).space.PX_16) + 48 };
    }
    const obj12 = { style: items8, showSubscribeButton: tmp54 };
    items8[3] = tmp51;
    const obj13 = { children: items };
    tmp54 = !userHasSubscription && !enabled;
    items[9] = tmp40(tmp42Result, obj12);
    return tmp(tmp2, obj13);
  }
  let obj6 = { style: items8, children: null };
  items8[2] = { paddingTop: num };
  const items9 = [c11(tmp6(7434), {}), , ];
  let obj7 = {
    contentContainerStyle: tmp4.scrollContainer,
    onLayout: callback1,
    onScroll: function handleScroll(nativeEvent) {
      let contentOffset;
      let layoutMeasurement;
      ({ layoutMeasurement, contentOffset } = nativeEvent.nativeEvent);
      const tmp2 = !c11 && layoutMeasurement.height + contentOffset.y >= tmp.height;
      if (tmp2) {
        const obj2 = { location_stack: analyticsLocations };
        const obj = AnalyticsUtilsDefault;
        obj.track(AnalyticEvents.PREMIUM_MARKETING_SURFACE_REACHED_BOTTOM, obj2);
        _undefined(true);
      }
      callback(layoutMeasurement.height + contentOffset.y);
      const tmp11 = closure_16;
      if (tmp11) {
        let current;
        const tmp12 = showAfterLastCard;
        if (tmp12) {
          current = ref3.current;
        } else {
          current = ref.current + ref2.current;
        }
        let tmp17 = current > 0;
        set = sharedValue.set;
        if (tmp17) {
          tmp17 = contentOffset.y > current;
        }
        const result = set(tmp17);
      }
    },
    scrollEventThrottle: 0,
    showsVerticalScrollIndicator: false,
    children: null
  };
  if (!userHasSubscription) {
    if (null == premiumTrialOffer) {
      let renderScrollContentResult;
      if (null == premiumDiscountOffer) {
        const tmp29 = enabled;
        let obj8 = { children: renderScrollContent };
        renderScrollContentResult = tmp27(enabled, obj8);
      }
      obj7.children = renderScrollContentResult;
      items9[1] = c11(tmp28, obj7);
      let tmp27Result2 = null;
      if (tmp9) {
        let obj9 = { style: tmp4.sectionWidth, isVisible: sharedValue, backgroundColor: tmp4.themedBackground.backgroundColor };
        tmp27Result2 = tmp27(tmp6(14433), obj9);
      }
      items9[2] = tmp27Result2;
      obj6.children = items9;
      return tmp25(tmp26, obj6);
    }
  }
  renderScrollContentResult = renderScrollContent(false);
};
