// Module ID: 14742
// Function ID: 14743
// Name: PremiumManagePlan
// Dependencies: [5, 32, 19, 17, 7021, 2180, 1392, 2184, 2187, 2188, 8571, 2127, 6205, 1071, 6152, 1394, 21, 3, 5398, 575, 1509, 7032, 7055, 5926, 1114, 7835, 10548, 7862, 504, 5431, 5405, 1091, 6157, 6885, 10493, 10555, 1259, 10545, 10554, 2183, 38, 6194, 6122, 14743, 14744, 10519, 10357, 10356, 8813, 5940, 10513, 10553, 6982, 10550, 10329, 10562, 8272, 2198, 7025, 5953, 1189, 8791, 1637, 14688, 8570, 5935, 7917, 8811, 14691, 10623, 5265, 5911, 14745, 7527, 7531, 10559, 14721, 2]
// Exports: default

// Module 14742 (PremiumManagePlan)
import LoggerDefault from "Logger" /* 3 */;
import nativeDefault from "native" /* 575 */;
import ConstantsIOS from "ConstantsIOS" /* 1091 */;
import intl13 from "intl" /* 1114 */;
import native from "native" /* 1189 */;
import useNavigation from "useNavigation" /* 1509 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1637 */;
import SubscriptionPlanRecord from "SubscriptionPlanRecord" /* 2180 */;
import HelpdeskUtilsDefault from "HelpdeskUtils" /* 2198 */;
import VisualEffectViewAnimatedDefault from "VisualEffectViewAnimated" /* 5911 */;
import Text_Text from "Text/Text" /* 5926 */;
import useMountEffectDefault from "useMountEffect" /* 5935 */;
import LinearGradientDefault from "LinearGradient" /* 5953 */;
import PaymentConstants from "PaymentConstants" /* 6152 */;
import actions_BillingActionCreators from "actions/BillingActionCreators" /* 6157 */;
import TableRowConstants from "TableRowConstants" /* 7021 */;
import Card_Card from "Card/Card" /* 7025 */;
import Pressables from "Pressables" /* 7032 */;
import ArrowLargeLeftIcon from "ArrowLargeLeftIcon" /* 7055 */;
import UserSettingsModalActionCreatorsDefault from "UserSettingsModalActionCreators" /* 7527 */;
import UserSettingsUtils from "UserSettingsUtils" /* 7531 */;
import useFractionalPremiumInfoDefault from "useFractionalPremiumInfo" /* 8570 */;
import AssetRegistryDefault from "AssetRegistry" /* 8791 */;
import PremiumFeaturesCardDefault from "PremiumFeaturesCard" /* 10329 */;
import PremiumSubscriptionDetails from "PremiumSubscriptionDetails" /* 10513 */;
import PremiumBillingInfoDefault from "PremiumBillingInfo" /* 10553 */;
import PremiumManagementUtils from "PremiumManagementUtils" /* 10555 */;
import PremiumAccountCreditDefault from "PremiumAccountCredit" /* 10559 */;
import PremiumNitroHomeUtils from "PremiumNitroHomeUtils" /* 10623 */;
import useFPDurationLeftDefault from "useFPDurationLeft" /* 14691 */;
import PremiumFeaturesTableDefault from "PremiumFeaturesTable" /* 14721 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import UserStore from "UserStore" /* 1392 */;
import BillingInfoStore from "BillingInfoStore" /* 2184 */;
import SubscriptionPlanStore from "SubscriptionPlanStore" /* 2187 */;
import SubscriptionStore from "SubscriptionStore" /* 2188 */;
import EntitlementStore from "EntitlementStore" /* 8571 */;
import AppStateStore from "AppStateStore" /* 2127 */;
import IAPStore from "IAPStore" /* 6205 */;
import Constants from "Constants" /* 1071 */;
import PremiumConstants from "PremiumConstants" /* 1394 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let c1, c4, forApplication, importDefault, navigation;

let c9;
let closure_19;
let closure_20;
let closure_21;
let closure_22;
let closure_24;
let closure_25;
let closure_26;
let closure_27;
let closure_28;
let closure_29;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
let size;
function ManagePlanHeader() {
  let intl;
  let items;
  const tmp = closure_32();
  const obj = useNavigation;
  let closure_0 = obj.useNavigation();
  const obj2 = { style: tmp.headerContainer, children: items };
  const obj3 = {
    style: tmp.backButtonWrapper,
    onPress() {
      return closure_0.pop();
    },
    children: seenTutorial(ArrowLargeLeftIcon.ArrowLargeLeftIcon, { size: "md" })
  };
  const PressableOpacity = Pressables.PressableOpacity;
  items = [seenTutorial(PressableOpacity, obj3), , ];
  const obj4 = { variant: "heading-md/semibold", accessibilityRole: "header", children: intl.string(intl13.t["1bX7Tx"]) };
  const Text = Text_Text.Text;
  intl = intl13.intl;
  items[1] = seenTutorial(Text, obj4);
  const obj5 = { style: tmp.backButtonWrapper };
  items[2] = seenTutorial(metroImportDefault, obj5);
  return mostRecentSelectedTextChannelIds(metroImportDefault, obj2);
}
function SubscriptionAndBillingInfo(subscription) {
  let Button;
  let _undefined;
  let c8;
  let closure_3;
  let closure_5;
  let formatRateResult;
  let fractionalPremiumInfo;
  let intl;
  let intl10;
  let intl11;
  let intl12;
  let intl4;
  let intl5;
  let intl6;
  let intl8;
  let intl9;
  let isPremiumGroup;
  let items10;
  let items11;
  let items12;
  let items13;
  let items14;
  let items15;
  let items16;
  let items17;
  let items18;
  let items19;
  let items20;
  let items21;
  let items22;
  let items23;
  let items9;
  let logger;
  let obj14;
  let obj48;
  let premiumGroupRole;
  let premiumTypeSubscription;
  let state;
  let tmp21;
  subscription = subscription.subscription;
  ({ fractionalPremiumInfo, isPremiumGroup, premiumGroupRole } = subscription);
  let analyticsLocations;
  let stateFromStores2;
  let first2;
  react = undefined;
  c8 = undefined;
  const tmp = closure_34();
  let tmp2 = analyticsLocations;
  let tmp3 = stateFromStores2;
  analyticsLocations = analyticsLocations(stateFromStores2[25])().analyticsLocations;
  const tmp4 = subscription;
  let obj = subscription(stateFromStores2[26]);
  let obj2 = { subscriptionId: subscription.id, renewal: true, applyEntitlements: true, analyticsLocations, analyticsLocation: analyticsLocations(stateFromStores2[27]).PREMIUM_SUBSCRIPTION_DETAILS };
  let tmp5 = first2;
  const first = first2(obj.useFetchSubscriptionInvoicePreview(obj2), 1)[0];
  let obj3 = subscription(stateFromStores2[26]);
  let obj4 = { subscriptionId: subscription.id, preventFetch: subscription.status !== constants2.PAST_DUE };
  const first1 = first2(obj3.useGetSubscriptionInvoice(obj4), 1)[0];
  let obj5 = subscription(stateFromStores2[28]);
  let items = [IAPStore];
  const stateFromStores = obj5.useStateFromStores(items, function() {
    if (subscription.isOnPlatformMatchingExternalPaymentGateway) {
      if (null != subscription.paymentGatewayPlanId) {
        if ("" !== subscription.paymentGatewayPlanId) {
          return IAPStore.getProduct(subscription.paymentGatewayPlanId);
        }
      }
      const _Error = Error;
      const self = this;
      const self2 = this;
      const error = new Error("Subscription missing plan ID");
      throw error;
    } else {
      return null;
    }
  });
  const items1 = [SubscriptionStore];
  const obj6 = subscription(stateFromStores2[28]);
  const stateFromStores1 = obj6.useStateFromStores(items1, () => premiumTypeSubscription.getPremiumTypeSubscription());
  const items2 = [BillingInfoStore];
  const obj7 = subscription(stateFromStores2[28]);
  stateFromStores2 = obj7.useStateFromStores(items2, () => BillingInfoStore.isSubscriptionFetching);
  let tmp12 = null !== stateFromStores1 && stateFromStores1.hasActiveTrial;
  const tmp4Result = tmp4(tmp3[20]);
  _asyncToGenerator = tmp4Result.useNavigation();
  const tmp4Result9 = tmp4(tmp3[29]);
  const theme = tmp4Result9.useThemeContext().theme;
  const tmp4Result10 = tmp4(tmp3[30]);
  const isThemeLightResult = tmp4Result10.isThemeLight(theme);
  const tmp5Result = tmp5(react.useState(null), 2);
  first2 = tmp5Result[0];
  react = tmp5Result[1];
  const items3 = [AppStateStore];
  const tmp4Result11 = tmp4(tmp3[28]);
  const stateFromStores3 = tmp4Result11.useStateFromStores(items3, () => state.getState());
  const items4 = [first2, stateFromStores2, stateFromStores3];
  const effect = react.useEffect(() => {
    const tmp2 = "opening_mobile_web" === first2 && stateFromStores3 !== ConstantsIOS.AppStates.ACTIVE;
    if (tmp2) {
      closure_5("in_mobile_web");
    }
    const tmp8 = "in_mobile_web" === tmp && stateFromStores3 === ConstantsIOS.AppStates.ACTIVE;
    if (tmp8) {
      const obj = actions_BillingActionCreators;
      const subscriptions = obj.fetchSubscriptions();
      closure_5("start_fetching_update");
    }
    const tmp17 = "start_fetching_update" === first2 && stateFromStores2;
    if (tmp17) {
      closure_5("fetching_update");
    }
    const tmp20 = "fetching_update" !== first2 || stateFromStores2;
    if (!tmp20) {
      closure_5(null);
    }
  }, items4);
  const tmp18 = tmp2(tmp3[33])(() => {
    const obj = subscription(stateFromStores2[34]);
    return obj.getNewAnalyticsLoadId();
  });
  const loadId = tmp18;
  const items5 = [subscription, first2, analyticsLocations, tmp18];
  const memo = react.useMemo(() => {
    let args;
    let load_id;
    if ("start_fetching_update" !== first2) {
      if ("fetching_update" !== tmp) {
        let obj2 = PremiumManagementUtils;
        const obj3 = {
          returnCtaAsComponent: true,
          loadId,
          shouldAllowExternalManagement: true,
          onSuccessCallback() {
                let items;
                logger.log("Successfully opened mobile web Nitro Management page");
                const obj2 = { load_id, location_stack: items, custom_checkout_flow: constants2.MOBILE_WEB_REDIRECT_CHECKOUT };
                const obj = analyticsLocations(stateFromStores2[36]);
                items = [...closure_1_1, analyticsLocations(stateFromStores2[27]).MOBILE_APP_MANAGE_PREMIUM_SUBSCRIPTION_CTA];
                obj.track(constants.MOBILE_OPEN_STANDALONE_MANAGE_SUBSCRIPTION_PAGE, obj2);
                closure_1_5("opening_mobile_web");
              }
        };
        const externalManagementMessage = obj2.getExternalManagementMessage(subscription, obj3);
        let tmp5 = null;
        const tmp6 = require;
        if (null != externalManagementMessage) {
          let tmp3 = externalManagementMessage;
          if (!react.isValidElement(externalManagementMessage)) {
            let obj = { variant: "body-sm/medium", color: "text-default", children: externalManagementMessage };
            tmp3 = seenTutorial(tmp6(5926).Text, obj);
          }
          tmp5 = tmp3;
        }
        return tmp5;
      }
    }
    return seenTutorial(React4, { size: "small" });
  }, items5);
  [tmp21, c8] = tmp5(react.useState(false), 2);
  tmp5(react.useState(false), 2);
  const tmp4Result12 = tmp4(tmp3[37]);
  const appleSubscriptionOwnership = tmp4Result12.useAppleSubscriptionOwnership(subscription);
  const obj8 = { fractionalPremiumInfo };
  const tmp4Result13 = tmp4(tmp3[38]);
  const billingInformationNative = tmp4Result13.useBillingInformationNative(subscription, first, first1, false, obj8);
  if (null == first) {
    return null;
  } else {
    let tier2LogoBlack;
    const tmp2Result = tmp2(tmp3[39]);
    const planIdFromInvoice = tmp2Result.getPlanIdFromInvoice(subscription, first);
    const tmp2Result6 = tmp2(tmp3[39]);
    const statusFromInvoice = tmp2Result6.getStatusFromInvoice(subscription, first);
    tmp2(tmp3[40])(null != closure_27[planIdFromInvoice], "missing subscription planInfo");
    const obj9 = { subscription, planId: planIdFromInvoice, price: formatRateResult, includePremiumGuilds: true };
    formatRateResult = null;
    const getPlanDescription = tmp2(tmp3[39]).getPlanDescription;
    tmp2(tmp3[39]);
    if (null != stateFromStores) {
      const tmp4Result14 = tmp4(tmp3[41]);
      formatRateResult = tmp4Result14.formatRate(stateFromStores.priceString, tmp51.interval, tmp51.intervalCount);
    }
    const planDescription = getPlanDescription(obj9);
    if (statusFromInvoice !== constants2.CANCELED) {
      if (statusFromInvoice !== constants2.PAUSE_PENDING) {
        if (statusFromInvoice !== constants2.PAST_DUE) {
          if (null != subscription.renewalMutations) {
            const _Date = Date;
            let self = this;
            let self2 = this;
            const date = new Date(subscription.currentPeriodEnd);
            let result = date;
            if (!subscription.isPurchasedExternally) {
              const tmp4Result15 = tmp4(tmp3[39]);
              result = tmp4Result15.extendDateWithUnconsumedFractionalPremium(date, fractionalPremiumInfo.unactivatedUnits);
            }
            const obj10 = { style: tmp.container, children: null };
            const obj11 = { style: tmp.mutationWarningContainer, children: null };
            const items6 = [closure_28(tmp4(tmp3[52]).AnnouncementsWarningIcon, { size: "md" }), ];
            const obj12 = { style: tmp.mutationText, children: null };
            const Text6 = tmp4(tmp3[23]).Text;
            const intl7 = tmp4(tmp3[24]).intl;
            const format = intl7.format;
            if (!subscription.hasExternalPlanChange) {
              let displayName;
              if (!isNoneSubscription(subscription.renewalMutations.planId)) {
                const tmp2Result8 = tmp2(tmp3[39]);
                displayName = tmp2Result8.getDisplayName(subscription.renewalMutations.planId);
              }
              const obj13 = { variant: "heading-xs/medium", color: "text-default", children: format(tmp38, obj14) };
              obj14 = { planName: displayName, date: result };
              const items7 = [closure_28(Text6, obj13), ];
              const obj15 = { subscription };
              items7[1] = closure_28(tmp2(tmp3[53]), obj15);
              obj12.children = items7;
              items6[1] = closure_29(loadId, obj12);
              obj11.children = items6;
              const items8 = [closure_29(loadId, obj11), , ];
              const obj16 = { premiumType: closure_26.TIER_2, hideButton: true, isPremiumGroup, premiumGroupRole };
              items8[1] = closure_28(tmp2(tmp3[54]), obj16);
              const obj17 = { style: tmp.extraInfoContainer, children: items9 };
              const obj18 = { variant: "body-sm/medium", color: "text-default", accessibilityRole: "header", children: intl8.string(tmp4(tmp3[24]).t.YCrcPL) };
              const Text7 = tmp4(tmp3[23]).Text;
              intl8 = tmp4(tmp3[24]).intl;
              items9 = [closure_28(Text7, obj18), ];
              const obj19 = { style: tmp.extraInfoTextContainer, children: items10 };
              const obj20 = { variant: "body-sm/medium", color: "text-default", children: intl9.string(tmp4(tmp3[24]).t["MTG+3O"]) };
              const Text8 = tmp4(tmp3[23]).Text;
              intl9 = tmp4(tmp3[24]).intl;
              items10 = [closure_28(Text8, obj20), , ];
              const obj21 = { variant: "body-sm/medium", color: "text-default", children: billingInformationNative };
              items10[1] = closure_28(tmp4(tmp3[23]).Text, obj21);
              items10[2] = null != memo && memo;
              items9[1] = closure_29(loadId, obj19);
              items8[2] = closure_29(loadId, obj17);
              obj10.children = items8;
              return closure_29(loadId, obj10);
            }
            const tmp4Result16 = tmp4(tmp3[39]);
            displayName = tmp4Result16.getExternalPlanDisplayName(subscription.renewalMutations);
          } else {
            let tmp54Result;
            const obj22 = { style: tmp.container, children: items12 };
            const obj23 = { style: tmp.pillAndCardContainer, children: items11 };
            if (tmp12) {
              const obj24 = { style: tmp.pillPosition, children: closure_28(tmp4(tmp3[55]).PremiumReferralTrialPill, {}) };
              tmp12 = closure_28(tmp55, obj24);
            }
            items11 = [tmp12, ];
            const obj25 = { premiumType: closure_26.TIER_2, forFractionalPremium: fractionalPremiumInfo.fractionalState !== constants4.NONE, hideButton: true, isPremiumGroup, premiumGroupRole };
            items11[1] = closure_28(tmp2(tmp3[54]), obj25);
            items12 = [closure_29(loadId, obj23), ];
            const obj26 = { style: tmp.extraInfoContainer, children: items13 };
            const obj27 = { variant: "body-sm/medium", color: "text-default", children: intl.string(tmp4(tmp3[24]).t.YCrcPL) };
            const Text = tmp4(tmp3[23]).Text;
            intl = tmp4(tmp3[24]).intl;
            items13 = [closure_28(Text, obj27), , , ];
            if (appleSubscriptionOwnership.isMismatch()) {
              const obj28 = { accessibilityRole: "alert", style: tmp.appleAccountMismatchNotice, children: items14 };
              const obj29 = { size: "sm", color: tmp2(tmp3[19]).colors.ICON_FEEDBACK_WARNING };
              const WarningIcon = tmp4(tmp3[56]).WarningIcon;
              items14 = [tmp26(WarningIcon, obj29), ];
              const obj30 = { variant: "body-sm/medium", color: "text-strong", style: tmp.appleAccountMismatchNoticeText, children: intl4.string(tmp4(tmp3[24]).t.meauFg) };
              const Text3 = tmp4(tmp3[23]).Text;
              intl4 = tmp4(tmp3[24]).intl;
              items14[1] = closure_28(Text3, obj30);
              tmp54Result = tmp54(tmp55, obj28);
            } else {
              let stringResult;
              const obj31 = { style: tmp.extraInfoTextContainer, children: items15 };
              const Text2 = tmp4(tmp3[23]).Text;
              if (null != memo) {
                const intl3 = tmp4(tmp3[24]).intl;
                stringResult = intl3.string(tmp4(tmp3[24]).t["MTG+3O"]);
              } else {
                const intl2 = tmp4(tmp3[24]).intl;
                const obj32 = {
                  onSwitchPlans() {
                                  const obj = PremiumSubscriptionDetails;
                                  return obj.handleManageSubscription(subscription, closure_3, analyticsLocations);
                                },
                  onCancel() {
                                  const obj = PremiumSubscriptionDetails;
                                  return obj.onCancelClick(subscription, analyticsLocations);
                                }
                };
                stringResult = intl2.format(tmp4(tmp3[24]).t.fvk30i, obj32);
              }
              const obj33 = { variant: "body-sm/medium", color: "text-default", children: stringResult };
              items15 = [tmp26(Text2, obj33), , ];
              const obj34 = { subscription };
              items15[1] = closure_28(tmp4(tmp3[51]).GoogleManagementLink, obj34);
              items15[2] = null != memo && memo;
              tmp54Result = tmp54(tmp55, obj31);
            }
            items13[1] = tmp54Result;
            const obj35 = { variant: "body-sm/medium", color: "text-default", children: intl5.string(tmp4(tmp3[24]).t.Sb6wI1) };
            const Text4 = tmp4(tmp3[23]).Text;
            intl5 = tmp4(tmp3[24]).intl;
            items13[2] = closure_28(Text4, obj35);
            const obj36 = { style: items16, children: items17 };
            items16 = [tmp.extraInfoTextContainer, { gap: 4 }];
            const obj37 = { variant: "body-md/semibold", color: "text-default", children: intl6.string(tmp4(tmp3[24]).t.KXQjfc) };
            const Text5 = tmp4(tmp3[23]).Text;
            intl6 = tmp4(tmp3[24]).intl;
            items17 = [tmp26(Text5, obj37), ];
            const obj38 = { variant: "body-sm/medium", color: "text-default", children: billingInformationNative };
            items17[1] = closure_28(tmp4(tmp3[23]).Text, obj38);
            items13[3] = closure_29(loadId, obj36);
            items12[1] = closure_29(loadId, obj26);
            return closure_29(loadId, obj22);
          }
        }
      }
    }
    const obj39 = { style: tmp.container, children: items21 };
    const obj40 = { style: tmp.errorHeader, children: items20 };
    const obj41 = { style: tmp.headerBackground, children: items18 };
    const obj42 = { source: tmp2(isThemeLightResult ? tmp3[43] : tmp3[44]), style: tmp.headerBackgroundImage };
    const tmp2Result9 = tmp2(tmp3[42]);
    items18 = [closure_28(tmp2Result9, obj42), , ];
    const obj43 = { style: tmp.logoContainer, children: items19 };
    const obj44 = { source: tmp2(tmp3[45]), style: tmp.wumpusImg };
    const tmp2Result10 = tmp2(tmp3[42]);
    items19 = [closure_28(tmp2Result10, obj44), ];
    const PremiumImage = tmp4(tmp3[46]).PremiumImage;
    if (isThemeLightResult) {
      tier2LogoBlack = tmp4(tmp3[47]).PremiumImages.tier2LogoBlack;
    } else {
      tier2LogoBlack = tmp2(tmp3[48]);
    }
    const obj45 = { image: tier2LogoBlack, style: tmp.logoStyle };
    items19[1] = closure_28(PremiumImage, obj45);
    items18[1] = closure_29(loadId, obj43);
    const obj46 = { variant: "heading-xs/medium", color: "text-default", children: planDescription };
    items18[2] = closure_28(tmp4(tmp3[23]).Text, obj46);
    items20 = [closure_29(loadId, obj41), ];
    let isOnPlatformMatchingExternalPaymentGateway = subscription.isOnPlatformMatchingExternalPaymentGateway;
    if (isOnPlatformMatchingExternalPaymentGateway) {
      const obj47 = { style: tmp.errorHeaderPrimaryButton, children: closure_28(Button, obj48) };
      obj48 = {
        size: "sm",
        variant: "secondary",
        text: intl10.string(tmp4(tmp3[24]).t.lTCb0c),
        onPress: _asyncToGenerator(async (arg0, value) => {
              let closure_0;
              let closure_2;
              let obj2;
              if (c4 === 2) {
                c4 = 3;
                throw new TypeError("Generator functions may not be called on executing generators");
              } else if (tmp3 === 3) {
                if (arg0 === 1) {
                  throw value;
                } else if (arg0 === 2) {
                  const obj3 = { value, done: true };
                  return obj3;
                } else {
                  return { value: "JSON", done: null };
                }
              } else {
                let c3;
                try {
                  c4 = 2;
                  if (0 === c1) {
                    if (arg0 === 1) {
                      c4 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c4 = 3;
                      const obj4 = { value, done: true };
                      return obj4;
                    } else {
                      _undefined(true);
                      c3 = 1;
                      c1 = 2;
                      c4 = 1;
                      const obj5 = { value: obj2.onResubscribeClick(subscription), done: false };
                      obj2 = tmp(stateFromStores2[50]);
                      return obj5;
                    }
                  } else if (1 === tmp4) {
                    c3 = 0;
                    closure_128_8(false);
                    throw stateFromStores2;
                  } else if (arg0 === 1) {
                    c4 = 3;
                    throw value;
                  } else if (arg0 === 2) {
                    c3 = 0;
                    closure_128_8(false);
                    c4 = 3;
                    const obj = { value, done: true };
                    return obj;
                  } else {
                    c3 = 0;
                    closure_128_8(false);
                    c4 = 3;
                    return { value: "JSON", done: null };
                  }
                } catch (tmp21) {
                  stateFromStores2 = tmp21;
                  if (0 === c3) {
                    c4 = 3;
                    throw tmp21;
                  } else {
                    c1 = 1;
                  }
                }
              }
            }),
        loading: tmp21,
        disabled: tmp21
      };
      Button = tmp4(tmp3[49]).Button;
      intl10 = tmp4(tmp3[24]).intl;
      isOnPlatformMatchingExternalPaymentGateway = tmp44(tmp43, obj47);
    }
    items20[1] = isOnPlatformMatchingExternalPaymentGateway;
    items21 = [closure_29(loadId, obj40), ];
    const obj49 = { style: tmp.extraInfoContainer, children: items22 };
    const obj50 = { variant: "body-sm/medium", color: "text-default", accessibilityRole: "header", children: intl11.string(tmp4(tmp3[24]).t.YCrcPL) };
    const Text9 = tmp4(tmp3[23]).Text;
    intl11 = tmp4(tmp3[24]).intl;
    items22 = [closure_28(Text9, obj50), ];
    const obj51 = { style: tmp.extraInfoTextContainer, children: items23 };
    const obj52 = { variant: "body-sm/medium", color: "text-default", children: intl12.string(tmp4(tmp3[24]).t["MTG+3O"]) };
    const Text10 = tmp4(tmp3[23]).Text;
    intl12 = tmp4(tmp3[24]).intl;
    items23 = [closure_28(Text10, obj52), , , ];
    const obj53 = { variant: "body-sm/medium", color: "text-default", children: billingInformationNative };
    items23[1] = closure_28(tmp4(tmp3[23]).Text, obj53);
    const obj54 = { subscription };
    items23[2] = closure_28(tmp4(tmp3[51]).GoogleManagementLink, obj54);
    items23[3] = null != memo && memo;
    items22[1] = closure_29(loadId, obj51);
    items21[1] = closure_29(loadId, obj49);
    return closure_29(loadId, obj39);
  }
}
function FractionalPremiumCredits(durationText) {
  let AYGoBn;
  let Icon;
  let activationDate;
  let format;
  let fractionalPremiumInfo;
  let hasUnactivatedUnits;
  let intl;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let items2;
  let obj10;
  let obj11;
  let obj12;
  let obj13;
  let obj18;
  let obj23;
  let obj26;
  let obj29;
  let obj6;
  let obj7;
  let showPremiumFeaturesCard;
  let tmp11;
  let unactivatedHoursString;
  ({ fractionalPremiumInfo, showPremiumFeaturesCard, hasUnactivatedUnits, unactivatedHoursString, activationDate } = durationText);
  durationText = durationText.durationText;
  const tmp = closure_34();
  const obj = { style: tmp.container, children: null };
  if (showPremiumFeaturesCard) {
    const obj2 = { premiumType: closure_26.TIER_2, forFractionalPremium: true, hideButton: true };
    showPremiumFeaturesCard = seenTutorial(PremiumFeaturesCardDefault, obj2);
  }
  const items = [showPremiumFeaturesCard, ];
  const obj3 = { style: tmp.extraInfoContainer, children: null };
  const obj4 = { variant: "body-sm/medium", color: "text-default", children: intl.string(intl13.t.Obre8v) };
  const Text = Text_Text.Text;
  intl = intl13.intl;
  const items1 = [seenTutorial(Text, obj4), , ];
  const obj5 = { variant: "body-md/semibold", color: "text-default", children: format(AYGoBn, obj6) };
  const Text2 = Text_Text.Text;
  const intl2 = intl13.intl;
  format = intl2.format;
  obj6 = { helpCenterLink: obj7.getArticleURL(constants.FRACTIONAL_PREMIUM_ABOUT) };
  AYGoBn = intl13.t.AYGoBn;
  obj7 = HelpdeskUtilsDefault;
  items1[1] = seenTutorial(Text2, obj5);
  const obj8 = { style: tmp.fpRowStart, start: true, end: false, variant: "primary", children: null };
  const obj9 = { style: tmp.fpRowIcon, children: seenTutorial(tmp11, obj10) };
  const Card = Card_Card.Card;
  obj10 = { style: obj11, start: { x: 0, y: 0 }, end: { x: 0, y: 1 }, colors: items2, children: seenTutorial(metroImportDefault, obj12) };
  obj11 = { padding: 6, borderRadius: nativeDefault.radii.sm };
  tmp11 = LinearGradientDefault;
  items2 = [nativeDefault.unsafe_rawColors.GUILD_BOOSTING_BLUE, nativeDefault.unsafe_rawColors.GUILD_BOOSTING_PURPLE];
  obj12 = { children: seenTutorial(Icon, obj13) };
  obj13 = { color: nativeDefault.unsafe_rawColors.WHITE, source: AssetRegistryDefault, size: native.IconSizes.LARGE };
  Icon = native.Icon;
  const items3 = [seenTutorial(metroImportDefault, obj9), ];
  const obj14 = { style: tmp.fpRowContent, children: null };
  const obj15 = { variant: "body-sm/semibold", style: tmp.fpUnitsTitle, children: intl3.string(intl13.t.DFMPWS) };
  const Text3 = Text_Text.Text;
  intl3 = intl13.intl;
  const items4 = [seenTutorial(Text3, obj15), ];
  if (hasUnactivatedUnits) {
    let tmp8Result;
    if (fractionalPremiumInfo.fractionalState === constants4.NONE) {
      const obj16 = { variant: "body-sm/medium", children: unactivatedHoursString };
      tmp8Result = tmp8(tmp9(5926).Text, obj16);
    }
    items4[1] = tmp8Result;
    obj14.children = items4;
    items3[1] = mostRecentSelectedTextChannelIds(metroImportDefault, obj14);
    obj8.children = items3;
    const items5 = [mostRecentSelectedTextChannelIds(Card, obj8), , ];
    const obj17 = { style: tmp.dividerContainer, children: seenTutorial(metroImportDefault, obj18) };
    obj18 = { style: tmp.divider };
    items5[1] = seenTutorial(metroImportDefault, obj17);
    const obj19 = { start: false, end: true, style: tmp.fpRowEnd, variant: "secondary", children: null };
    const obj20 = { style: tmp.fpRowContent, children: null };
    if (hasUnactivatedUnits) {
      let tmp8Result5;
      if (fractionalPremiumInfo.fractionalState === constants4.NONE) {
        const obj21 = { variant: "body-md/semibold", children: intl6.string(intl13.t["hT6i/0"]) };
        const Text6 = tmp9(5926).Text;
        intl6 = tmp9(1114).intl;
        const items6 = [seenTutorial(Text6, obj21), ];
        let tmp8Result3 = undefined !== activationDate;
        if (tmp8Result3) {
          const obj22 = { variant: "body-xs/medium", color: "text-subtle", children: intl7.format(intl13.t["0Vwb/l"], obj23) };
          const Text7 = tmp9(5926).Text;
          intl7 = tmp9(1114).intl;
          obj23 = { activateDate: activationDate };
          tmp8Result3 = tmp8(Text7, obj22);
        }
        const obj24 = { children: items6 };
        items6[1] = tmp8Result3;
        tmp8Result5 = tmp2(tmp3, obj24);
      }
      const items7 = [tmp8Result5, ];
      if (hasUnactivatedUnits) {
        let tmp8Result4;
        if (fractionalPremiumInfo.fractionalState === constants4.NONE) {
          const obj25 = { style: tmp.fpUnactivatedHoursPill, children: seenTutorial(Text_Text.Text, obj26) };
          obj26 = { variant: "body-sm/medium", style: tmp.fpTimeRemainingText, children: unactivatedHoursString };
          tmp8Result4 = tmp8(tmp3, obj25);
        }
        const obj27 = { children: items5 };
        items7[1] = tmp8Result4;
        obj20.children = items7;
        obj19.children = mostRecentSelectedTextChannelIds(metroImportDefault, obj20);
        items5[2] = seenTutorial(tmp14, obj19);
        items1[2] = mostRecentSelectedTextChannelIds(metroImportDefault, obj27);
        obj3.children = items1;
        items[1] = mostRecentSelectedTextChannelIds(metroImportDefault, obj3);
        obj.children = items;
        return mostRecentSelectedTextChannelIds(metroImportDefault, obj);
      }
      const obj28 = { style: tmp.fpTimeRemainingPill, children: seenTutorial(Text_Text.Text, obj29) };
      obj29 = { variant: "body-sm/medium", style: tmp.fpTimeRemainingText, children: durationText };
      tmp8Result4 = tmp8(tmp3, obj28);
    }
    const obj30 = { variant: "body-md/semibold", style: tmp.fpTimeRemaining, children: intl5.string(intl13.t["3G0CTC"]) };
    const Text5 = tmp9(5926).Text;
    intl5 = tmp9(1114).intl;
    tmp8Result5 = tmp8(Text5, obj30);
  }
  const obj31 = { variant: "body-sm/medium", style: tmp.fpUnitsStatusText, children: intl4.string(intl13.t["B66Z+f"]) };
  const Text4 = tmp9(5926).Text;
  intl4 = tmp9(1114).intl;
  tmp8Result = tmp8(Text4, obj31);
}
let _asyncToGenerator = _asyncToGenerator_mod;
let react = react_mod;
({ StyleSheet: metroRequire, View: metroImportDefault, ScrollView: metroImportAll, ActivityIndicator: c9 } = react_native);
const TABLE_DIVIDER_WIDTH = TableRowConstants.TABLE_DIVIDER_WIDTH;
const isNoneSubscription = SubscriptionPlanRecord.isNoneSubscription;
({ AnalyticEvents: closure_19, HelpdeskArticles: closure_20, SubscriptionStatusTypes: closure_21, UserSettingsSections: closure_22 } = Constants);
const CustomCheckoutFlow = PaymentConstants.CustomCheckoutFlow;
({ FractionalPremiumStates: closure_24, PREMIUM_SUBSCRIPTION_APPLICATION: closure_25, PremiumTypes: closure_26, SubscriptionPlanInfo: closure_27 } = PremiumConstants);
({ jsx: closure_28, jsxs: closure_29 } = Fragment);
let tmp6 = new LoggerDefault("PremiumManagePlan");
let closure_30 = tmp6;
let createStyles = createStyles_mod;
let obj = { background: obj2, container: obj3, contentContainer: { marginTop: 24, display: "flex", gap: 12 }, topBlur: { position: "absolute", zIndex: 5, top: 0, left: 0, right: 0 }, accountCredit: { paddingHorizontal: 16 }, accountCreditList: obj4, featuresTable: { paddingTop: 16 }, subscriptionHeader: { marginTop: 20, width: "100%" }, billingInfo: { marginTop: 20, width: "100%" } };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, height: "100%" };
createStyles = createStyles.createStyles;
obj3 = { display: "flex", paddingHorizontal: nativeDefault.modules.mobile.TABLE_ROW_PADDING };
obj4 = { borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
let closure_31 = createStyles(obj);
createStyles = createStyles_mod;
let obj5 = { headerContainer: { display: "flex", flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 8, justifyContent: "space-between" }, backButtonWrapper: size };
size = { width: 24, height: 24, borderRadius: nativeDefault.radii.lg, alignItems: "center", justifyContent: "center" };
let closure_32 = createStyles.createStyles(obj5);
createStyles = createStyles_mod;
let closure_34 = createStyles.createStyles(() => {
  let obj3;
  const obj = { container: { display: "flex", flexDirection: "column", gap: 12 }, errorHeader: { backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, borderRadius: nativeDefault.radii.lg, overflow: "hidden" }, headerBackground: { padding: 16 }, headerBackgroundImage: obj3, logoContainer: { flexDirection: "row", alignItems: "center", marginBottom: 12 }, wumpusImg: { marginRight: 10, height: 36, width: 51 }, logoStyle: { height: 32, width: 78 }, errorHeaderPrimaryButton: { marginBottom: 16, marginHorizontal: 16 }, extraInfoContainer: { paddingTop: 16, paddingHorizontal: 16, display: "flex", gap: 8 }, extraInfoTextContainer: { padding: 16, borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, display: "flex", gap: 18 }, mutationWarningContainer: { display: "flex", flexDirection: "row", alignItems: "flex-start", gap: 8, padding: 16, borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH }, mutationText: { flex: 1 }, fpTimeRemaining: { color: nativeDefault.colors.TEXT_BRAND }, fpTimeRemainingPill: { borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.CONTROL_PRIMARY_BACKGROUND_ACTIVE, paddingVertical: 4, paddingHorizontal: 8 }, fpUnactivatedHoursPill: { borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG, paddingVertical: 4, paddingHorizontal: 8 }, fpTimeRemainingText: { color: nativeDefault.colors.WHITE }, fpUnitsTitle: { color: nativeDefault.colors.MOBILE_TEXT_HEADING_PRIMARY }, fpUnitsStatusText: { color: nativeDefault.colors.TEXT_BRAND, marginStart: 18, flexShrink: 1 }, fpRowStart: { padding: nativeDefault.modules.mobile.TABLE_ROW_PADDING, minHeight: nativeDefault.modules.mobile.TABLE_ROW_HEIGHT, flexDirection: "row", alignItems: "center", backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH }, fpRowIcon: { marginEnd: nativeDefault.modules.mobile.TABLE_ROW_PADDING }, fpRowContent: { flexShrink: 1, flexGrow: 1, display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between" }, fpRowEnd: { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST }, dividerContainer: { height: TABLE_DIVIDER_WIDTH }, divider: { height: TABLE_DIVIDER_WIDTH, backgroundColor: nativeDefault.colors.BORDER_SUBTLE }, pillAndCardContainer: { position: "relative" }, pillPosition: { position: "absolute", top: -18, left: 5, zIndex: 99 }, appleAccountMismatchNotice: { alignSelf: "stretch", width: "100%", flexDirection: "row", alignItems: "flex-start", gap: nativeDefault.space.PX_8, padding: nativeDefault.space.PX_12, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_FEEDBACK_WARNING, borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_WARNING }, appleAccountMismatchNoticeText: { flex: 1 } };
  obj3 = { width: undefined, height: undefined };
  ({ backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, borderRadius: nativeDefault.radii.lg, overflow: "hidden" });
  const merged = Object.assign(metroRequire.absoluteFillObject);
  ({ padding: 16, borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, display: "flex", gap: 18 });
  ({ display: "flex", flexDirection: "row", alignItems: "flex-start", gap: 8, padding: 16, borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH });
  ({ color: nativeDefault.colors.TEXT_BRAND });
  ({ borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.CONTROL_PRIMARY_BACKGROUND_ACTIVE, paddingVertical: 4, paddingHorizontal: 8 });
  ({ borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG, paddingVertical: 4, paddingHorizontal: 8 });
  ({ color: nativeDefault.colors.WHITE });
  ({ color: nativeDefault.colors.MOBILE_TEXT_HEADING_PRIMARY });
  ({ color: nativeDefault.colors.TEXT_BRAND, marginStart: 18, flexShrink: 1 });
  ({ padding: nativeDefault.modules.mobile.TABLE_ROW_PADDING, minHeight: nativeDefault.modules.mobile.TABLE_ROW_HEIGHT, flexDirection: "row", alignItems: "center", backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH });
  ({ marginEnd: nativeDefault.modules.mobile.TABLE_ROW_PADDING });
  ({ backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST });
  ({ height: TABLE_DIVIDER_WIDTH, backgroundColor: nativeDefault.colors.BORDER_SUBTLE });
  ({ alignSelf: "stretch", width: "100%", flexDirection: "row", alignItems: "flex-start", gap: nativeDefault.space.PX_8, padding: nativeDefault.space.PX_12, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_FEEDBACK_WARNING, borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_WARNING });
  return obj;
});
size = size_mod;
let result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumManagePlan.tsx");

export default function PremiumManagePlan() {
  let currentPeriodEnd;
  let currentUser;
  let flag;
  let hasTrackedScrolledToBottom;
  let intl;
  let items10;
  let items6;
  let items8;
  let items9;
  let tmp10;
  let tmp11;
  const f111385 = () => {
    const items = [SubscriptionStore.getPremiumTypeSubscription(), SubscriptionStore.hasFetchedSubscriptions()];
    return items;
  };
  const tmp = closure_31();
  const rect = useSafeAreaInsetsDefault();
  const top = rect.top;
  const bottom = rect.bottom;
  let obj = navigation(14688);
  const youBarSettingsOutsideSafeAreaTop = obj.useYouBarSettingsOutsideSafeAreaTop();
  let obj2 = navigation(1509);
  navigation = obj2.useNavigation();
  let obj3 = react;
  let items = [navigation];
  const layoutEffect = react.useLayoutEffect(() => {
    navigation.setOptions({ headerShown: false });
  }, items);
  const items1 = [SubscriptionPlanStore];
  const obj4 = navigation(504);
  const stateFromStores = obj4.useStateFromStores(items1, () => SubscriptionPlanStore.isLoadedForPremiumSKUs());
  const items2 = [SubscriptionStore];
  const obj5 = navigation(504);
  [tmp10, tmp11] = obj5.useStateFromStoresArray(items2, f111385);
  _slicedToArray(obj5.useStateFromStoresArray(items2, f111385), 2);
  const items3 = [UserStore];
  const obj6 = navigation(504);
  const stateFromStores1 = obj6.useStateFromStores(items3, () => currentUser.getCurrentUser());
  const tmp12 = useFractionalPremiumInfoDefault({ forceFetch: true });
  useMountEffectDefault(() => {
    const isSubscriptionFetching = SubscriptionStore.hasFetchedSubscriptions() || BillingInfoStore.isSubscriptionFetching;
    if (!isSubscriptionFetching) {
      const obj = navigation(dependencyMap[32]);
      const subscriptions = obj.fetchSubscriptions();
    }
    const tmp5 = SubscriptionPlanStore.isLoadedForPremiumSKUs() || SubscriptionPlanStore.isFetchingForPremiumSKUs();
    if (!tmp5) {
      const obj3 = navigation(dependencyMap[66]);
      const premiumSubscriptionPlans = obj3.fetchPremiumSubscriptionPlans();
    }
  });
  const obj8 = navigation(8811);
  let isInReverseTrial = obj8.useIsInReverseTrial();
  const tmp15 = useFPDurationLeftDefault;
  const tmp15Result = tmp15(tmp12.endsAt, navigation(14691).CountDownMessageTypes.SHORT_TIME);
  const obj9 = navigation(2183);
  const unactivatedFractionalPremiumDurationString = obj9.getUnactivatedFractionalPremiumDurationString(tmp12);
  if (null !== tmp10) {
    if (!tmp10.isPurchasedExternally) {
      currentPeriodEnd = tmp10.currentPeriodEnd;
    }
  }
  let tmp29Result4 = tmp12.fractionalState !== constants4.NONE;
  if (tmp29Result4) {
    tmp29Result4 = !(isInReverseTrial && tmp12.unactivatedUnits.length <= 0);
  }
  if (!tmp29Result4) {
    tmp29Result4 = tmp17;
  }
  const tmp4Result = navigation(5431);
  const theme = tmp4Result.useThemeContext().theme;
  importDefault = obj3.useRef(false);
  const callback = obj3.useCallback((nativeEvent) => {
    const obj = PremiumNitroHomeUtils;
    const obj2 = { nativeEvent: nativeEvent.nativeEvent, trackedType: "your_nitro_plan", hasTrackedScrolledToBottom };
    return obj.trackIfScrolledToBottom(obj2);
  }, []);
  const items4 = [EntitlementStore];
  let tmp23 = null != tmp10;
  const tmp4Result2 = navigation(504);
  const stateFromStores2 = tmp4Result2.useStateFromStores(items4, function() {
    forApplication = forApplication.getForApplication(closure_1_25);
    if (forApplication == null) {
      const _Set = Set;
      const self = this;
      const self2 = this;
      forApplication = new Set();
    }
    return forApplication;
  }, [], tmp4(5265).areSetsEqual);
  if (tmp23) {
    tmp23 = !tmp10.isBoostOnly;
  }
  if (tmp23) {
    tmp23 = stateFromStores;
  }
  if (tmp23) {
    tmp23 = tmp11;
  }
  let tmp27Result = null != tmp10 && tmp10.isBoostOnly && stateFromStores && tmp11;
  let premiumGroupRole;
  if (stateFromStores1 != null) {
    premiumGroupRole = stateFromStores1.premiumGroupRole;
  }
  let result;
  if (stateFromStores1 != null) {
    result = stateFromStores1.isPremiumWithPremiumGroup();
  }
  const items5 = [tmp.topBlur, ];
  let num = 0;
  const obj7 = { style: tmp.background, children: items6 };
  const tmp2Result = VisualEffectViewAnimatedDefault;
  if (!youBarSettingsOutsideSafeAreaTop) {
    num = top;
  }
  items5[1] = { height: num };
  items6 = [closure_28(tmp2Result, { blurAmount: 0.2, style: items5, blurTheme: theme }), ];
  const items7 = [tmp.container, ];
  let num2 = 16;
  const tmp31 = closure_8;
  if (!youBarSettingsOutsideSafeAreaTop) {
    num2 = top;
  }
  const obj10 = { contentContainerStyle: items7, onScrollEndDrag: callback, onMomentumScrollEnd: callback, scrollEventThrottle: 0, children: items8 };
  items7[1] = { paddingTop: num2, paddingBottom: bottom };
  items8 = [closure_28(ManagePlanHeader, {}), ];
  const obj11 = { style: tmp.contentContainer, children: items9 };
  items9 = [closure_28(tmp2(14745), {}), , , , , , , ];
  let tmp29Result = tmp23;
  if (tmp29Result) {
    const obj12 = { subscription: tmp10, fractionalPremiumInfo: tmp12, isPremiumGroup: result, premiumGroupRole };
    tmp29Result = tmp29(SubscriptionAndBillingInfo, obj12);
  }
  items9[1] = tmp29Result;
  if (isInReverseTrial) {
    const obj13 = { premiumType: closure_26.TIER_2, forFractionalPremium: true, hideButton: true };
    isInReverseTrial = tmp29(tmp2(10329), obj13);
  }
  items9[2] = isInReverseTrial;
  let tmp29Result3 = result && !tmp23;
  if (tmp29Result3) {
    const obj14 = { premiumType: closure_26.TIER_2, hideButton: true, hidePrice: true, isPremiumGroup: true, premiumGroupRole };
    tmp29Result3 = tmp29(tmp2(10329), obj14);
  }
  items9[3] = tmp29Result3;
  if (tmp29Result4) {
    const obj15 = { fractionalPremiumInfo: tmp12, showPremiumFeaturesCard: tmp12.fractionalState === constants4.FP_ONLY, hasUnactivatedUnits: unactivatedFractionalPremiumDurationString.length > 0, unactivatedHoursString: unactivatedFractionalPremiumDurationString, activationDate: currentPeriodEnd, durationText: tmp15Result };
    tmp29Result4 = tmp29(FractionalPremiumCredits, obj15);
  }
  items9[4] = tmp29Result4;
  if (tmp27Result) {
    const obj16 = { children: items10 };
    const obj17 = {
      style: tmp.subscriptionHeader,
      onClickManagePremiumGuild: function handleLearnMorePremiumGuild() {
          const routes = navigation.getState().routes;
          const found = routes.find((name) => name.name === constants.GUILD_BOOSTING);
          const obj = UserSettingsModalActionCreatorsDefault;
          obj.setSection(constants.GUILD_BOOSTING);
          const obj2 = UserSettingsUtils;
          const obj3 = { destinationPane: constants.GUILD_BOOSTING };
          const result = obj2.trackUserSettingsPaneViewed(obj3);
          if (null != found) {
            navigation.navigate(constants.GUILD_BOOSTING, undefined, { pop: true });
          } else {
            navigation.push(constants.GUILD_BOOSTING);
          }
        },
      subscription: tmp10
    };
    items10 = [closure_28(tmp2(10513), obj17), ];
    const obj18 = { style: tmp.billingInfo, subscription: tmp10 };
    items10[1] = closure_28(PremiumBillingInfoDefault, obj18);
    tmp27Result = tmp27(tmp28, obj16);
  }
  items9[5] = tmp27Result;
  const obj19 = { style: tmp.accountCredit, creditListContainerStyle: tmp.accountCreditList, currentSubscription: tmp10, entitlements: stateFromStores2, hasPremiumGroup: flag };
  flag = result;
  const tmp2Result3 = PremiumAccountCreditDefault;
  if (result == null) {
    flag = false;
  }
  items9[6] = closure_28(tmp2Result3, obj19);
  const obj20 = { style: tmp.featuresTable, variant: "nitro_home", titleOverride: intl.string(navigation(1114).t.QXx2gs), isFractionalOnly: tmp12.fractionalState === constants4.FP_ONLY, isPremiumGroup: result, premiumGroupRole };
  const tmp2Result4 = PremiumFeaturesTableDefault;
  intl = tmp4(1114).intl;
  items9[7] = closure_28(tmp2Result4, obj20);
  items8[1] = closure_29(closure_7, obj11);
  items6[1] = closure_29(tmp31, obj10);
  return closure_29(closure_7, obj7);
};
export const BACK_BUTTON_SIZE = 24;
