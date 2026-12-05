// Module ID: 10413
// Function ID: 10414
// Name: SocialLayerStorefrontGiftModal
// Dependencies: [19, 6600, 1071, 21, 504, 7636, 7663, 1381, 8687, 10399, 10400, 2190, 5745, 1258, 10393, 10414, 1113, 7378, 10411, 10401, 10415, 13727, 13728, 2]
// Exports: default

// Module 10413 (SocialLayerStorefrontGiftModal)
import Fragment from "Fragment" /* 21 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import SocialLayerStorefrontNativeActionCreators from "SocialLayerStorefrontNativeActionCreators" /* 10393 */;
import SocialLayerStorefrontGiftProductDetailsDefault from "SocialLayerStorefrontGiftProductDetails" /* 13727 */;
import SocialLayerStorefrontGiftPurchaseSectionDefault from "SocialLayerStorefrontGiftPurchaseSection" /* 13728 */;
import react from "react" /* 19 */;
import SKUStore from "SKUStore" /* 6600 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
({ AnalyticEvents: closure_4, PaymentGateways: hasOwnProperty } = Constants);
const jsx = Fragment.jsx;
let result = size.fileFinishedImporting("modules/slayer_storefront/native/SocialLayerStorefrontGiftModal.tsx");

export default function SocialLayerStorefrontGiftModal(skuId) {
  let GOOGLE;
  let analyticsLocations;
  let giftingOrigin;
  let intl;
  let items5;
  let obj5;
  let onGiftModalDismiss;
  let tmp10;
  skuId = skuId.skuId;
  ({ analyticsLocations, onGiftModalDismiss, giftingOrigin } = skuId);
  let stateFromStores;
  let analyticsLocations2;
  const lockedRecipientUser = skuId.lockedRecipientUser;
  let obj = skuId(stateFromStores[4]);
  const items = [analyticsLocations2];
  const items1 = [skuId];
  stateFromStores = obj.useStateFromStores(items, () => SKUStore.get(skuId), items1);
  const items2 = [];
  const tmp7 = giftingOrigin(stateFromStores[5]);
  const arraySpreadResult = HermesBuiltin.arraySpread(items2, analyticsLocations, 0);
  items2[arraySpreadResult] = giftingOrigin(stateFromStores[6]).SLAYER_STOREFRONT_NATIVE_GIFT_MODAL;
  const tmp4 = analyticsLocations2;
  analyticsLocations2 = tmp7(items2).analyticsLocations;
  const obj2 = skuId(stateFromStores[7]);
  if (obj2.isIOS()) {
    GOOGLE = tmp9.APPLE_ADVANCED_COMMERCE;
    tmp10 = tmp9;
  } else {
    GOOGLE = tmp9.GOOGLE;
    tmp10 = tmp9;
  }
  const GiftACOMOrderExperiment = tmp2(tmp3[8]).GiftACOMOrderExperiment;
  let enabled = GiftACOMOrderExperiment.useConfig({ location: "SocialLayerStorefrontGiftModal" }).enabled;
  const tmp2Result = skuId(stateFromStores[9]);
  let isAndroidSlayerOTPOrdersEnabled = tmp2Result.useIsAndroidSlayerOTPOrdersEnabled("SocialLayerStorefrontGiftModal");
  const tmp12 = giftingOrigin(stateFromStores[10])(stateFromStores, true);
  const items3 = [tmp4];
  const items4 = [skuId];
  const tmp2Result4 = skuId(stateFromStores[4]);
  const stateFromStores1 = tmp2Result4.useStateFromStores(items3, () => SKUStore.isFetchingGoogleSkuIds(skuId), items4);
  const tmp2Result5 = skuId(stateFromStores[11]);
  const result = tmp2Result5.isGooglePlayBillingSupported() && null == tmp12 && stateFromStores1;
  if (GOOGLE !== tmp10.APPLE_ADVANCED_COMMERCE) {
    if (isAndroidSlayerOTPOrdersEnabled) {
      isAndroidSlayerOTPOrdersEnabled = null != tmp12;
    }
    enabled = isAndroidSlayerOTPOrdersEnabled;
  }
  giftingOrigin(stateFromStores[12])(() => {
    let applicationId;
    const tmp = AnalyticsUtilsDefault;
    const track = tmp.track;
    const OPEN_MODAL = constants.OPEN_MODAL;
    const obj = { location_stack: analyticsLocations2, type: SocialLayerStorefrontNativeActionCreators.SOCIAL_LAYER_STOREFRONT_GIFT_MODAL_KEY, sku_id: skuId, application_id: applicationId };
    applicationId = undefined;
    if (stateFromStores != null) {
      applicationId = stateFromStores.applicationId;
    }
    track(OPEN_MODAL, obj);
  });
  let tmp18 = null;
  if (null != stateFromStores) {
    let tmp19Result2;
    const tmp2Result6 = skuId(stateFromStores[11]);
    if (tmp2Result6.isSocialLayerStorefrontGiftingSupported()) {
      let tmp19Result;
      if (result) {
        tmp19Result = tmp19(tmp2(tmp3[17]).SceneLoadingIndicator, {});
      } else {
        const obj3 = { skuIDs: [], activeSubscription: null, children: null };
        const NativePaymentContextProvider = tmp2(tmp3[18]).NativePaymentContextProvider;
        ({ paymentGateway: GOOGLE, orderRequired: enabled, skuIds: items5, isGift: true, activeSubscription: null, initialExternalGatewayFacet: tmp12, onOrderRetryCancellation: skuId(stateFromStores[14]).closeSocialLayerStorefrontGiftModal, checkoutAnalyticsFields: obj5, analyticsInitialStep: "gift_customization", children: null });
        items5 = [skuId];
        giftingOrigin(stateFromStores[19]);
        obj5 = { is_gift: true, location_stack: analyticsLocations2, payment_type: "sku", sku_id: skuId, sku_type: null, sku_product_line: null, application_id: null };
        ({ type: obj10.sku_type, productLine: obj10.sku_product_line, applicationId: obj10.application_id } = stateFromStores);
        tmp19Result = tmp19(NativePaymentContextProvider, obj3);
      }
      tmp19Result2 = tmp19Result;
    } else {
      const obj7 = { onDismiss: onGiftModalDismiss, title: intl.string(skuId(stateFromStores[16]).t["JCFN/y"]) };
      const tmp6Result2 = giftingOrigin(stateFromStores[15]);
      intl = tmp2(tmp3[16]).intl;
      tmp19Result2 = tmp19(tmp6Result2, obj7);
    }
    tmp18 = tmp19Result2;
  }
  return tmp18;
};
