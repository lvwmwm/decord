// Module ID: 10621
// Function ID: 10622
// Name: PremiumMarketingButtonActions
// Dependencies: [9827, 1394, 1071, 9836, 10622, 6187, 8793, 10625, 10674, 7861, 8521, 8441, 14387, 10641, 14422, 2]
// Exports: getButtonActionHandler

// Module 10621 (PremiumMarketingButtonActions)
import PremiumConstants from "PremiumConstants" /* 1394 */;
import openPremiumPlanSelectionActionSheetDefault from "openPremiumPlanSelectionActionSheet" /* 6187 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7861 */;
import openUserSettings from "openUserSettings" /* 8441 */;
import CollectiblesActionCreators from "CollectiblesActionCreators" /* 8521 */;
import ProductIds from "ProductIds" /* 8793 */;
import cta_button from "cta_button" /* 9836 */;
import navigateToSocialLayerStorefrontDefault from "navigateToSocialLayerStorefront" /* 10622 */;
import showMarketingMomentRewardScreen from "showMarketingMomentRewardScreen" /* 10625 */;
import openProfileSettings from "openProfileSettings" /* 10641 */;
import utils_openGiftModal from "utils/openGiftModal" /* 10674 */;
import openBadgeDirectoryScreen from "openBadgeDirectoryScreen" /* 14387 */;
import openPhoenixSettings from "openPhoenixSettings" /* 14422 */;
import PromotionsStore from "PromotionsStore" /* 9827 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let TIER_2, constants;

let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
const PremiumTypes = PremiumConstants.PremiumTypes;
({ AnalyticsSections: hasOwnProperty, AnalyticsObjects: metroRequire, AnalyticsObjectTypes: metroImportDefault, UserSettingsSections: metroImportAll } = Constants);
let result = size.fileFinishedImporting("modules/premium/premium_marketing/native/PremiumMarketingButtonActions.tsx");

export function getButtonActionHandler(giftModalDestination) {
  let analyticsLocations;
  let buttonAction;
  let closure_5;
  let onPaymentDismiss;
  let onPaymentSuccess;
  let page;
  ({ buttonAction, applicationId: require, shopCollectionId: importDefault, analyticsLocations: dependencyMap, analyticsPage: PromotionsStore, onPaymentSuccess: PremiumTypes, onPaymentDismiss: closure_5 } = giftModalDestination);
  constants = undefined;
  let tmp = require;
  const tmp2 = dependencyMap;
  giftModalDestination = giftModalDestination.giftModalDestination;
  if (cta_button.ButtonAction.OPEN_SOCIAL_LAYER_STOREFRONT === buttonAction) {
    return () => {
      if (null != require) {
        const obj = { applicationId: tmp };
        navigateToSocialLayerStorefrontDefault(obj);
      }
    };
  } else if (cta_button.ButtonAction.OPEN_TIER_1_PAYMENT_MODAL === buttonAction) {
    return () => {
      let obj2;
      const obj = { analyticsLocation: obj2, analyticsLocations: dependencyMap, premiumType: PremiumTypes.TIER_1, onPaymentSuccess: PremiumTypes, onPaymentDismiss };
      obj2 = { page: PromotionsStore, section: hasOwnProperty.FOOTER, object: metroRequire.BUTTON_CTA, objectType: metroImportDefault.TIER_1 };
      return openPremiumPlanSelectionActionSheetDefault(obj);
    };
  } else {
    if (cta_button.ButtonAction.OPEN_TIER_2_PAYMENT_MODAL !== buttonAction) {
      if (cta_button.ButtonAction.OPEN_TIER_2_PAYMENT_MODAL_CUSTOM_CONFIRMATION_FOOTER !== buttonAction) {
        if (cta_button.ButtonAction.OPEN_PLAN_SELECTION_MODAL === buttonAction) {
          return () => {
            let obj2;
            const obj = { analyticsLocation: obj2, analyticsLocations: dependencyMap, onPaymentSuccess: PremiumTypes, onPaymentDismiss };
            obj2 = { page: PromotionsStore, section: hasOwnProperty.FOOTER, object: metroRequire.BUTTON_CTA, objectType: metroImportDefault.BUY };
            return openPremiumPlanSelectionActionSheetDefault(obj);
          };
        } else if (cta_button.ButtonAction.OPEN_GIFT_MODAL === buttonAction) {
          constants = giftModalDestination === cta_button.GiftModalDestination.TIER_2;
          return () => {
            let obj2;
            TIER_2 = undefined;
            const openGiftModal = utils_openGiftModal.openGiftModal;
            utils_openGiftModal;
            if (constants) {
              TIER_2 = PremiumTypes.TIER_2;
            }
            const obj = { premiumType: TIER_2, analyticsLocation: obj2, analyticsLocations: dependencyMap };
            obj2 = { section: hasOwnProperty.FOOTER, object: metroRequire.BUTTON_CTA, objectType: constants ? metroImportDefault.TIER_2 : metroImportDefault.BUY };
            return openGiftModal(obj);
          };
        } else if (cta_button.ButtonAction.OPEN_SHOP === buttonAction) {
          return () => {
            let obj6;
            const obj = { analyticsLocations: dependencyMap, analyticsSource: AnalyticsLocationDefault.PREMIUM_MARKETING };
            if (null != importDefault) {
              const obj3 = CollectiblesActionCreators;
              const result = obj3.dispatchOpenCollectiblesShop(obj);
              const obj5 = { screen: metroImportAll.COLLECTIBLES_SHOP_VIEW_ALL_CATEGORY_ITEMS, params: obj6 };
              obj6 = { categorySkuId: tmp2, analyticsContext: null };
              const obj4 = openUserSettings;
              obj4.openUserSettings(obj5);
            } else {
              const obj2 = CollectiblesActionCreators;
              obj2.openCollectiblesShop(obj);
            }
          };
        } else if (cta_button.ButtonAction.OPEN_BADGE_DIRECTORY === buttonAction) {
          return () => {
            const obj = openBadgeDirectoryScreen;
            return obj.openBadgeDirectoryScreen();
          };
        } else if (cta_button.ButtonAction.OPEN_EDIT_PROFILE === buttonAction) {
          return () => {
            const obj = openProfileSettings;
            return obj.openProfileSettings({ isWYSIWYGEnabled: false });
          };
        } else if (cta_button.ButtonAction.OPEN_SETTINGS_PHOENIX === buttonAction) {
          return () => {
            const obj = openPhoenixSettings;
            return obj.openPhoenixSettings();
          };
        } else {
          const OPEN_MARKETING_PAGE = cta_button.ButtonAction.OPEN_MARKETING_PAGE;
          return () => {
            const obj = openUserSettings;
            const obj2 = { screen: constants2.PREMIUM };
            return obj.openUserSettings(obj2);
          };
        }
      }
    }
    return () => {
      let obj2;
      const length = PromotionsStore.getMarketingMomentRewardSkuIds();
      let obj = {
        analyticsLocation: obj2,
        analyticsLocations: dependencyMap,
        premiumType: PremiumTypes.TIER_2,
        onPaymentSuccess: PremiumTypes,
        onPaymentDismiss: function handlePaymentDismiss(arg0) {
          let isSuccess;
          let productId;
          ({ productId, isSuccess } = arg0);
          if (closure_5 != null) {
            const obj = { productId, isSuccess };
            tmp(obj);
          }
          const tmp5 = productId === ProductIds.ProductIds.PREMIUM_TIER_2_MONTHLY || productId === ProductIds.ProductIds.PREMIUM_TIER_2_YEARLY;
          if (isSuccess) {
            isSuccess = tmp5;
          }
          if (isSuccess) {
            isSuccess = length.length > 0;
          }
          if (isSuccess) {
            const tmp3Result = showMarketingMomentRewardScreen;
            const result = tmp3Result.showMarketingMomentRewardScreen(length[0]);
          }
        }
      };
      obj2 = { page: PromotionsStore, section: onPaymentDismiss.FOOTER, object: constants.BUTTON_CTA, objectType: TIER_2.TIER_2 };
      const tmp = openPremiumPlanSelectionActionSheetDefault(obj);
    };
  }
}
