// Module ID: 10453
// Function ID: 10454
// Name: UserSettingsPremium
// Dependencies: [32, 19, 17, 1392, 2187, 2188, 8572, 2127, 6204, 1071, 1394, 21, 1383, 10454, 8806, 5398, 10455, 1637, 7529, 7834, 7861, 5934, 1259, 504, 1509, 5265, 10456, 10458, 10460, 8575, 10331, 6218, 6217, 10511, 8810, 7526, 7530, 2183, 5214, 10512, 10552, 10558, 10559, 10327, 14514, 10489, 2]
// Exports: default

// Module 10453 (UserSettingsPremium)
import Fragment from "Fragment" /* 21 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1637 */;
import UserSettingsModalActionCreatorsDefault from "UserSettingsModalActionCreators" /* 7526 */;
import UserSettingsUtils from "UserSettingsUtils" /* 7530 */;
import useAnalyticsLocationsDefault from "useAnalyticsLocations" /* 7834 */;
import useAndroidAndLegacyIOSPremiumDiscountOffer2 from "useAndroidAndLegacyIOSPremiumDiscountOffer" /* 8806 */;
import UserOfferActionCreators from "UserOfferActionCreators" /* 8810 */;
import hooks_usePremiumDiscountOffer from "hooks/usePremiumDiscountOffer" /* 10454 */;
import useStoreConnectionErrorAlertDefault from "useStoreConnectionErrorAlert" /* 10455 */;
import BillingActionCreatorsDefault from "BillingActionCreators" /* 10460 */;
import UserTrialActionCreatorsDefault from "UserTrialActionCreators" /* 10511 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import UserStore from "UserStore" /* 1392 */;
import SubscriptionPlanStore from "SubscriptionPlanStore" /* 2187 */;
import SubscriptionStore from "SubscriptionStore" /* 2188 */;
import EntitlementStore from "EntitlementStore" /* 8572 */;
import AppStateStore from "AppStateStore" /* 2127 */;
import IAPStore from "IAPStore" /* 6204 */;
import Constants from "Constants" /* 1071 */;
import PremiumConstants from "PremiumConstants" /* 1394 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let USER_SETTINGS_CONTAINER_HORIZONTAL_PADDING;
let closure_14;
let closure_15;
let closure_16;
let closure_17;
let closure_18;
let hasOwnProperty;
let metroImportDefault;
let metroRequire;
let tmp3;
const useMountEffectDefault = tmp3(5934);
const AnalyticsLocationDefault = tmp3(7861);
const BlockedPaymentsCountryDisplayDefault = tmp3(10489);
const PremiumSubscriptionDetailsDefault = tmp3(10512);
const PremiumBillingInfoDefault = tmp3(10552);
const PremiumAccountCreditDefault = tmp3(10558);
const PremiumNitroHomeDefault = tmp3(10559);
const PremiumMarketingPageDefault = tmp3(14514);
({ ActivityIndicator: hasOwnProperty, View: metroRequire, ScrollView: metroImportDefault } = react_native);
({ AnalyticEvents: closure_14, AppStates: closure_15, UserSettingsSections: closure_16, USER_SETTINGS_CONTAINER_HORIZONTAL_PADDING } = Constants);
({ PremiumTypes: closure_17, PREMIUM_SUBSCRIPTION_APPLICATION: closure_18 } = PremiumConstants);
const jsx = Fragment.jsx;
if (PlatformUtils.isAndroid()) {
  let useAndroidAndLegacyIOSPremiumDiscountOffer = hooks_usePremiumDiscountOffer.usePremiumDiscountOffer;
} else {
  useAndroidAndLegacyIOSPremiumDiscountOffer = useAndroidAndLegacyIOSPremiumDiscountOffer2.useAndroidAndLegacyIOSPremiumDiscountOffer;
}
let obj = { root: { flex: 1 }, container: { paddingVertical: 24, paddingHorizontal: USER_SETTINGS_CONTAINER_HORIZONTAL_PADDING }, subscriptionHeader: { marginTop: 20, width: "100%" }, billingInfo: { marginTop: 20, width: "100%" }, accountCredit: { marginTop: 20, paddingHorizontal: USER_SETTINGS_CONTAINER_HORIZONTAL_PADDING, width: "100%" }, loadingSpinnerContainer: { display: "flex", alignItems: "center", justifyContent: "center", height: "100%" } };
let closure_21 = createStyles.createStyles(obj);
let result = size.fileFinishedImporting("modules/user_settings/premium/native/UserSettingsPremium.tsx");

export default function UserSettingsPremium(applicationId) {
  let activity_session_id;
  let channel_id;
  let guild_id;
  let isFromTextSection;
  let isFullScreenPresentation;
  let items2;
  let onClose;
  let onPaymentDismiss;
  let onPaymentSuccess;
  let premiumFeatureCardOrder;
  let product;
  let tmp13;
  let tmp14;
  let tmp34Result;
  let tmp34Result5;
  const f100987 = () => {
    const items = [premiumTrialOffer.getPremiumTypeSubscription(), premiumTrialOffer.hasFetchedSubscriptions()];
    return items;
  };
  applicationId = applicationId.applicationId;
  ({ activitySessionId: importDefault, channelId: dependencyMap, guildId: _slicedToArray, onClose, premiumFeatureCardOrder, isFullScreenPresentation } = applicationId);
  ({ isFromTextSection, onPaymentSuccess, onPaymentDismiss } = applicationId);
  if (isFullScreenPresentation === undefined) {
    isFullScreenPresentation = false;
  }
  let analyticsLocations;
  let state;
  let stateFromStores;
  let ref;
  let callback;
  let premiumTrialOffer;
  let closure_11;
  let state2;
  const tmp2 = closure_21();
  let tmp3 = importDefault;
  const tmp5 = useStoreConnectionErrorAlertDefault();
  const bottom = useSafeAreaInsetsDefault().bottom;
  let obj = applicationId(7529);
  const settingNavigationRoute = obj.useSettingNavigationRoute();
  let params = settingNavigationRoute.params;
  let analyticsLocations1;
  const tmp8 = useAnalyticsLocationsDefault;
  if (params != null) {
    analyticsLocations1 = params.analyticsLocations;
  }
  if (analyticsLocations1 == null) {
    analyticsLocations1 = [];
  }
  let items = [...analyticsLocations1];
  if (isFromTextSection) {
    const items1 = [AnalyticsLocationDefault.TEXT_AND_IMAGES];
    items2 = items1;
  } else {
    items2 = [];
  }
  const arraySpreadResult = HermesBuiltin.arraySpread(items, items2, tmp9);
  items[arraySpreadResult] = AnalyticsLocationDefault.PREMIUM_MARKETING;
  analyticsLocations = tmp8(items).analyticsLocations;
  useMountEffectDefault(() => {
    let obj;
    const params = settingNavigationRoute.params;
    let analyticsLocation;
    if (params != null) {
      analyticsLocation = params.analyticsLocation;
    }
    let section;
    if (analyticsLocation != null) {
      section = analyticsLocation.section;
    }
    if (null != section) {
      obj = { source_section: section };
      const obj2 = { source_section: section };
    } else {
      obj = {};
    }
    const track = AnalyticsUtilsDefault.track;
    const PREMIUM_MARKETING_PAGE_VIEWED = constants.PREMIUM_MARKETING_PAGE_VIEWED;
    const obj3 = { application_id: applicationId, location_stack: analyticsLocations, activity_session_id: importDefault, channel_id: dependencyMap, guild_id: _slicedToArray };
    AnalyticsUtilsDefault;
    const merged = Object.assign(obj);
    track(PREMIUM_MARKETING_PAGE_VIEWED, obj3);
  });
  const items3 = [premiumTrialOffer];
  const tmp6Result = applicationId(504);
  [tmp13, tmp14] = tmp6Result.useStateFromStoresArray(items3, f100987);
  _slicedToArray(tmp6Result.useStateFromStoresArray(items3, f100987), 2);
  const tmp6Result13 = applicationId(1509);
  state = tmp6Result13.useNavigation();
  const items4 = [state2];
  const tmp6Result14 = applicationId(504);
  stateFromStores = tmp6Result14.useStateFromStores(items4, () => state2.getState());
  ref = settingNavigationRoute.useRef(stateFromStores);
  const items5 = [closure_11];
  const tmp6Result15 = applicationId(504);
  const stateFromStores1 = tmp6Result15.useStateFromStores(items5, () => {
    const items = [closure_1_18];
    return closure_11.hasFetchedForApplicationIds(items);
  });
  const items6 = [closure_11];
  const tmp6Result16 = applicationId(504);
  const stateFromStores2 = tmp6Result16.useStateFromStores(items6, function() {
    let forApplication = closure_11.getForApplication(closure_1_18);
    if (forApplication == null) {
      const _Set = Set;
      const self = this;
      const self2 = this;
      forApplication = new Set();
    }
    return forApplication;
  }, [], tmp6(5265).areSetsEqual);
  const items7 = [callback];
  const tmp6Result17 = applicationId(504);
  let stateFromStores3 = tmp6Result17.useStateFromStores(items7, () => callback.isLoadedForPremiumSKUs());
  const items8 = [IAPStore];
  const tmp6Result18 = applicationId(504);
  const stateFromStores4 = tmp6Result18.useStateFromStores(items8, () => product.getProduct(applicationId(dependencyMap[26]).ProductIds.PREMIUM_TIER_2_MONTHLY));
  const items9 = [ref];
  const tmp6Result19 = applicationId(504);
  const stateFromStores5 = tmp6Result19.useStateFromStores(items9, () => {
    const currentUser = ref.getCurrentUser();
    let flag;
    if (currentUser != null) {
      flag = currentUser.isPremiumWithPremiumGroup();
    }
    if (flag == null) {
      flag = false;
    }
    return flag;
  });
  const tmp6Result20 = applicationId(10458);
  const isPaymentsBlocked = tmp6Result20.useIsPaymentsBlocked();
  callback = settingNavigationRoute.useCallback(() => {
    const obj = BillingActionCreatorsDefault;
    obj.init();
    const obj2 = applicationId(dependencyMap[29]);
    const userEntitlementsForApplication = obj2.fetchUserEntitlementsForApplication(closure_1_18);
    const ensureSkusLoaded = applicationId(dependencyMap[30]).ensureSkusLoaded;
    const items = [];
    applicationId(dependencyMap[30]);
    items[0] = applicationId(dependencyMap[26]).ProductIds.PREMIUM_TIER_2_MONTHLY;
    ensureSkusLoaded(items);
  }, []);
  const items10 = [callback];
  const effect = settingNavigationRoute.useEffect(() => {
    callback();
  }, items10);
  const items11 = [stateFromStores];
  const effect1 = settingNavigationRoute.useEffect(() => {
    let tmp3 = stateFromStores === constants2.ACTIVE;
    const tmp = stateFromStores;
    if (tmp3) {
      tmp3 = ref.current === tmp2.BACKGROUND;
    }
    if (tmp3) {
      const obj = BillingActionCreatorsDefault;
      obj.init();
    }
    ref.current = tmp;
  }, items11);
  const tmp6Result21 = applicationId(6218);
  premiumTrialOffer = tmp6Result21.usePremiumTrialOffer();
  const tmp26 = useAndroidAndLegacyIOSPremiumDiscountOffer();
  closure_11 = tmp26;
  const tmp6Result22 = applicationId(6217);
  const premiumTrialOfferPremiumType = tmp6Result22.usePremiumTrialOfferPremiumType();
  const items12 = [premiumTrialOffer, tmp26];
  const effect2 = settingNavigationRoute.useEffect(() => {
    if (null != premiumTrialOffer) {
      const obj = UserTrialActionCreatorsDefault;
      const result = obj.acknowledgeUserTrialOffer(tmp);
    }
    if (null != closure_11) {
      const obj2 = UserOfferActionCreators;
      obj2.acknowledgeUserOffer(undefined, tmp5);
    }
  }, items12);
  let tmp34Result6 = null != tmp13 && stateFromStores3 && tmp14;
  const tmp6Result23 = applicationId(2183);
  const hasTier2Premium = tmp6Result23.useHasTier2Premium();
  const tmp32 = !(hasTier2Premium && null == premiumFeatureCardOrder) && null == tmp13 && null == stateFromStores4 || !stateFromStores3 || !tmp14 || !stateFromStores1;
  state2 = tmp32;
  const items13 = [tmp32];
  const effect3 = settingNavigationRoute.useEffect(() => {
    let loadedForPremiumSKUs;
    if (state2) {
      const tmp = globalThis;
      const _setTimeout = setTimeout;
      const timeout = setTimeout(() => {
        let items;
        let obj2;
        const captureBillingException = applicationId(channel_id[38]).captureBillingException;
        applicationId(channel_id[38]);
        const error = new Error("Premium settings screen load timed out");
        const obj = { tags: obj2 };
        obj2 = { source: "UserSettingsPremium", iap_product_missing: String(null == product.getProduct(applicationId(channel_id[26]).ProductIds.PREMIUM_TIER_2_MONTHLY)), has_fetched_subscription_plans: String(loadedForPremiumSKUs.isLoadedForPremiumSKUs()), has_fetched_subscriptions: String(premiumTrialOffer.hasFetchedSubscriptions()), has_fetched_entitlements: String(closure_1_11.hasFetchedForApplicationIds(items)) };
        items = [closure_1_18];
        const result = captureBillingException(error, obj);
      }, 10000);
      return () => clearTimeout(closure_0);
    }
  }, items13);
  if (tmp32) {
    let obj2 = { style: tmp2.loadingSpinnerContainer, children: <analyticsLocations animating size="large" /> };
    tmp34Result = tmp34(state, obj2);
  } else if (isPaymentsBlocked) {
    let obj3 = { style: tmp2.container, children: jsx(BlockedPaymentsCountryDisplayDefault, {}) };
    tmp34Result = tmp34(stateFromStores, obj3);
  } else {
    const items14 = [tmp2.root, ];
    let num = 0;
    const tmp35 = state;
    const tmp6Result24 = applicationId(1383);
    if (tmp6Result24.isAndroid()) {
      num = bottom;
    }
    const obj4 = { style: items14, children: null };
    const obj6 = { marginBottom: num };
    items14[1] = obj6;
    const obj7 = { value: analyticsLocations, children: null };
    if (hasTier2Premium) {
      let tmp34Result4;
      if (null == premiumFeatureCardOrder) {
        const obj8 = { onClose };
        tmp34Result4 = tmp34(PremiumNitroHomeDefault, obj8);
      }
      obj7.children = tmp34Result4;
      obj4.children = <tmp36 {...obj7} />;
      tmp34Result = tmp34(tmp35, obj4);
    }
    let TIER_2_LEADING = premiumFeatureCardOrder;
    if (null == premiumFeatureCardOrder) {
      if (premiumTrialOfferPremiumType === TIER_0.TIER_0) {
        premiumFeatureCardOrder = tmp6(10327).PremiumFeatureCardOrder.TIER_0_LEADING;
      } else if (premiumTrialOfferPremiumType === tmp37.TIER_2) {
        premiumFeatureCardOrder = tmp6(10327).PremiumFeatureCardOrder.TIER_2_LEADING;
      }
      TIER_2_LEADING = premiumFeatureCardOrder;
    }
    const obj9 = { applicationId, userHasSubscription: tmp34Result6, subscriptionDetails: tmp34Result5, billingInfo: tmp34Result6, accountCredit: stateFromStores3, onClose, premiumFeatureCardOrder: TIER_2_LEADING, entitlements: stateFromStores2, onPaymentSuccess, onPaymentDismiss, isFullScreenPresentation };
    tmp34Result5 = tmp34Result6;
    const tmp3Result = PremiumMarketingPageDefault;
    if (tmp34Result6) {
      function handleLearnMorePremiumGuild() {
        const routes = state.getState().routes;
        const found = routes.find((name) => name.name === constants.GUILD_BOOSTING);
        const obj = UserSettingsModalActionCreatorsDefault;
        obj.setSection(constants3.GUILD_BOOSTING);
        const obj2 = UserSettingsUtils;
        const obj3 = { destinationPane: constants3.GUILD_BOOSTING };
        const result = obj2.trackUserSettingsPaneViewed(obj3);
        if (null != found) {
          state.navigate(constants3.GUILD_BOOSTING, undefined, { pop: true });
        } else {
          state.push(constants3.GUILD_BOOSTING);
        }
      }
      const obj10 = { style: tmp2.subscriptionHeader, onClickManagePremiumGuild: handleLearnMorePremiumGuild, subscription: tmp13 };
      tmp34Result5 = tmp34(PremiumSubscriptionDetailsDefault, obj10);
    }
    if (tmp34Result6) {
      const obj11 = { style: tmp2.billingInfo, subscription: tmp13 };
      tmp34Result6 = tmp34(PremiumBillingInfoDefault, obj11);
    }
    if (stateFromStores3) {
      const obj12 = { style: tmp2.accountCredit, currentSubscription: tmp13, entitlements: stateFromStores2, hasPremiumGroup: stateFromStores5 };
      stateFromStores3 = tmp34(PremiumAccountCreditDefault, obj12);
    }
    if (TIER_2_LEADING == null) {
      TIER_2_LEADING = tmp6(10327).PremiumFeatureCardOrder.TIER_2_LEADING;
    }
    tmp34Result4 = tmp34(tmp3Result, obj9);
  }
  return tmp34Result;
};
