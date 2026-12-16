// Module ID: 10632
// Function ID: 10633
// Name: SocialLayerStorefrontNativeActionCreators
// Dependencies: [5, 7923, 8873, 502, 6699, 1071, 21, 5739, 1114, 4321, 8880, 2194, 10504, 10505, 5878, 10633, 2126, 10637, 10652, 14030, 2]
// Exports: closeSocialLayerStorefrontGiftModal, closeSocialLayerStorefrontProductDetailsModal, openSocialLayerStorefrontGiftModal, openSocialLayerStorefrontProductDetailsModal, openSocialLayerStorefrontProductGiftPurchaseSuccessModal, openSocialLayerStorefrontProductSelfPurchaseSuccessModal, openSocialLayerStorefrontUnsupportedOnMobileAlert, toggleSocialLayerStorefrontWishlist

// Module 10632 (SocialLayerStorefrontNativeActionCreators)
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import intl3 from "intl" /* 1114 */;
import asyncRequire from "asyncRequire" /* 2126 */;
import BillingPlatformUtils from "BillingPlatformUtils" /* 2194 */;
import _modDef4321 from "module_4321" /* 4321 */;
import actions_AlertActionCreatorsDefault from "actions/AlertActionCreators" /* 5739 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
import WishlistActionCreatorsDefault from "WishlistActionCreators" /* 8880 */;
import SocialLayerStorefrontActionCreators from "SocialLayerStorefrontActionCreators" /* 10504 */;
import getStorefrontSkuFetchOptionsDefault from "getStorefrontSkuFetchOptions" /* 10505 */;
import redirectToSlayerStorefrontWebDefault from "redirectToSlayerStorefrontWeb" /* 10637 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import UserProfileStore from "UserProfileStore" /* 7923 */;
import WishlistStore from "WishlistStore" /* 8873 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import SKUStore from "SKUStore" /* 6699 */;
import size from "module_2" /* 2 */;

let c1, c2, firstWishlistId, id;

let obj = function _toggleSocialLayerStorefrontWishlist() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let obj3;
    let obj5;
    let closure_0 = arg0;
    if (c1 === 2) {
      c1 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        c1 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c1 = 3;
            throw value;
          } else if (arg0 === 2) {
            c1 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            id = id.getId();
            firstWishlistId = null;
            if (null != id) {
              firstWishlistId = firstWishlistId.getFirstWishlistId(id);
            }
            if (null != firstWishlistId) {
              if (WishlistStore.hasSkuId(firstWishlistId, closure_0)) {
                c2 = 2;
                c1 = 1;
                const obj6 = { value: obj5.removeSkuFromWishlist(firstWishlistId, closure_0), done: false };
                obj5 = WishlistActionCreatorsDefault;
                return obj6;
              }
            }
            c2 = 1;
            c1 = 1;
            const obj7 = { value: obj3.addSkuToWishlist(closure_0), done: false };
            obj3 = WishlistActionCreatorsDefault;
            return obj7;
          }
        } else {
          if (1 === tmp3) {
            if (arg0 === 1) {
              c1 = 3;
              throw value;
            } else if (arg0 === 2) {
              c1 = 3;
              const obj8 = { value, done: true };
              return obj8;
            }
          } else if (arg0 === 1) {
            c1 = 3;
            throw value;
          } else if (arg0 === 2) {
            c1 = 3;
            obj = { value, done: true };
            return obj;
          }
          c1 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp11) {
        c1 = 3;
        throw tmp11;
      }
    }
  });
  return obj(...arguments);
};
const constants = Constants.PriceSetAssignmentPurchaseTypes;
const jsx = Fragment.jsx;
let c10 = "social-layer-storefront-product-details-native-modal";
let c11 = "social-layer-storefront-native-gift-modal";
let result = size.fileFinishedImporting("modules/slayer_storefront/native/SocialLayerStorefrontNativeActionCreators.tsx");

export const SOCIAL_LAYER_STOREFRONT_PRODUCT_DETAILS_MODAL_KEY = "social-layer-storefront-product-details-native-modal";
export const SOCIAL_LAYER_STOREFRONT_GIFT_MODAL_KEY = "social-layer-storefront-native-gift-modal";
export const SOCIAL_LAYER_STOREFRONT_SELF_PURCHASE_SUCCESS_MODAL_KEY = "social-layer-storefront-self-purchase-success-native-modal";
export const SOCIAL_LAYER_STOREFRONT_GIFT_PURCHASE_SUCCESS_MODAL_KEY = "social-layer-storefront-gift-purchase-success-native-modal";
export function openSocialLayerStorefrontUnsupportedOnMobileAlert() {
  let intl;
  let intl2;
  obj = { title: intl.string(_modDef4321.XjhkM5), body: intl2.string(_modDef4321.NBFa62) };
  const show = actions_AlertActionCreatorsDefault.show;
  actions_AlertActionCreatorsDefault;
  intl = intl3.intl;
  intl2 = intl3.intl;
  show(obj);
}
export function toggleSocialLayerStorefrontWishlist() {
  return obj(...arguments);
}
export function openSocialLayerStorefrontProductDetailsModal(skuId) {
  obj = SocialLayerStorefrontActionCreators;
  const socialLayerStorefrontConfig = obj.fetchSocialLayerStorefrontConfig();
  skuId = skuId.skuId;
  const DEFAULT = constants.DEFAULT;
  const value = SKUStore.get(skuId);
  const obj3 = BillingPlatformUtils;
  let result = obj3.isGooglePlayBillingSupported();
  const obj2 = SKUStore;
  const tmp2 = dependencyMap;
  if (result) {
    result = null != value;
  }
  if (result) {
    const googleSkuIds = value.googleSkuIds;
    let tmp8;
    if (googleSkuIds != null) {
      tmp8 = googleSkuIds[DEFAULT];
    }
    result = null == tmp8;
  }
  if (result) {
    result = !obj2.isFetchingGoogleSkuIds(skuId);
  }
  if (result) {
    const tmpResult = SocialLayerStorefrontActionCreators;
    const socialLayerStorefrontSkuForApplication = tmpResult.fetchSocialLayerStorefrontSkuForApplication(value.applicationId, skuId, getStorefrontSkuFetchOptionsDefault());
  }
  const obj5 = ModalActionCreatorsDefault;
  obj5.pushLazy(asyncRequire(10633, tmp2.paths), skuId, c10, { presentation: "modal" });
}
export function closeSocialLayerStorefrontProductDetailsModal() {
  obj = ModalActionCreatorsDefault;
  obj.popWithKey(c10);
}
export function openSocialLayerStorefrontGiftModal(skuId) {
  obj = BillingPlatformUtils;
  const tmp2 = dependencyMap;
  if (obj.isSocialLayerStorefrontGiftingSupported()) {
    skuId = skuId.skuId;
    const GIFT = constants.GIFT;
    const value = SKUStore.get(skuId);
    const tmpResult = BillingPlatformUtils;
    let result = tmpResult.isGooglePlayBillingSupported();
    const obj3 = SKUStore;
    if (result) {
      result = null != value;
    }
    if (result) {
      const googleSkuIds = value.googleSkuIds;
      let tmp15;
      if (googleSkuIds != null) {
        tmp15 = googleSkuIds[GIFT];
      }
      result = null == tmp15;
    }
    if (result) {
      result = !obj3.isFetchingGoogleSkuIds(skuId);
    }
    if (result) {
      const tmpResult2 = SocialLayerStorefrontActionCreators;
      const socialLayerStorefrontSkuForApplication = tmpResult2.fetchSocialLayerStorefrontSkuForApplication(value.applicationId, skuId, getStorefrontSkuFetchOptionsDefault());
    }
    const obj6 = ModalActionCreatorsDefault;
    obj6.pushLazy(asyncRequire(10652, tmp2.paths), skuId, c11);
  } else {
    const tmp4 = redirectToSlayerStorefrontWebDefault;
    const value2 = SKUStore.get(skuId.skuId);
    let applicationId;
    if (value2 != null) {
      applicationId = value2.applicationId;
    }
    const obj2 = { applicationId, skuId: skuId.skuId, source: "openSocialLayerStorefrontGiftModal" };
    tmp4(obj2);
  }
}
export function closeSocialLayerStorefrontGiftModal() {
  obj = ModalActionCreatorsDefault;
  obj.popWithKey(c11);
}
export function openSocialLayerStorefrontProductSelfPurchaseSuccessModal(arg0) {
  let closure_0 = arg0;
  obj = actions_AlertActionCreatorsDefault;
  const obj2 = {
    importer() {
      const promise = asyncRequire(14030, dependencyMap.paths);
      return promise.then((SocialLayerStorefrontProductSelfPurchaseSuccessModal) => {
        closure_0 = SocialLayerStorefrontProductSelfPurchaseSuccessModal.SocialLayerStorefrontProductSelfPurchaseSuccessModal;
        return (arg0) => {
          const merged = Object.assign(closure_2_0);
          const merged1 = Object.assign(arg0);
          return <closure_0 />;
        };
      });
    },
    isDismissable: false
  };
  return obj.openLazy(obj2);
}
export function openSocialLayerStorefrontProductGiftPurchaseSuccessModal(arg0) {
  let closure_0 = arg0;
  obj = actions_AlertActionCreatorsDefault;
  const obj2 = {
    importer() {
      const promise = asyncRequire(14030, dependencyMap.paths);
      return promise.then((SocialLayerStorefrontProductGiftPurchaseSuccessModal) => {
        closure_0 = SocialLayerStorefrontProductGiftPurchaseSuccessModal.SocialLayerStorefrontProductGiftPurchaseSuccessModal;
        return (arg0) => {
          const merged = Object.assign(closure_2_0);
          const merged1 = Object.assign(arg0);
          return <closure_0 />;
        };
      });
    },
    isDismissable: false
  };
  return obj.openLazy(obj2);
}
