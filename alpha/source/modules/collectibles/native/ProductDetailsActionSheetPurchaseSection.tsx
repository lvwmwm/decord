// Module ID: 15273
// Function ID: 15274
// Name: ProductDetailsActionSheetPurchaseSection
// Dependencies: [32, 19, 17, 5399, 8540, 1073, 1071, 10636, 1394, 21, 5398, 575, 15274, 504, 5952, 8275, 13090, 5834, 14335, 1114, 6121, 9751, 9769, 9062, 5945, 1509, 7834, 5973, 15275, 2128, 8523, 15282, 1074, 15283, 10629, 8959, 5925, 5940, 2121, 8926, 15243, 2183, 8536, 8535, 9752, 10330, 8922, 15285, 9750, 10635, 15286, 15287, 1637, 5939, 15288, 1245, 1383, 6162, 5833, 2]
// Exports: default

// Module 15273 (ProductDetailsActionSheetPurchaseSection)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl10 from "intl" /* 1114 */;
import SentryUtilsDefault from "SentryUtils" /* 1245 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import PremiumConstants from "PremiumConstants" /* 1394 */;
import CollectiblesItemType from "CollectiblesItemType" /* 2121 */;
import asyncRequire from "asyncRequire" /* 2128 */;
import actions_AlertActionCreatorsDefault from "actions/AlertActionCreators" /* 5833 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import Text_Text from "Text/Text" /* 5925 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import ReleaseChannelUtils from "ReleaseChannelUtils" /* 6162 */;
import useAnalyticsLocationsDefault from "useAnalyticsLocations" /* 7834 */;
import OrbsIcon from "OrbsIcon" /* 8959 */;
import ProductPurchaseSuccessActionCreatorsDefault from "ProductPurchaseSuccessActionCreators" /* 10629 */;
import MainTabsConstants from "MainTabsConstants" /* 10636 */;
import openGiftModal from "openGiftModal" /* 14335 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import CollectiblesPurchaseStore from "CollectiblesPurchaseStore" /* 8540 */;
import CollectiblesShopConstants from "CollectiblesShopConstants" /* 1073 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let importDefault, navigation;

let c10;
let c9;
let closure_14;
let closure_15;
let metroImportAll;
let obj2;
let obj3;
let obj4;
let rect;
let unpackModuleId;
function GiftButton(onTrackPress) {
  let GiftIcon;
  let TEXT_STRONG;
  let analyticsLocations;
  let intl;
  let items1;
  let num;
  let obj6;
  let obj7;
  let skuId;
  let tmp17;
  let useReducedMotion;
  let variant;
  ({ product: require, analyticsLocations: importDefault, variant } = onTrackPress);
  if (variant === undefined) {
    variant = "primary";
  }
  onTrackPress = onTrackPress.onTrackPress;
  const tmp = closure_19();
  let obj = require("useShopGiftIconMarketing");
  const shopGiftIconMarketing = obj.useShopGiftIconMarketing();
  const trinketAnimationUrl = shopGiftIconMarketing.trinketAnimationUrl;
  let gradient = null;
  if ("primary" === variant) {
    gradient = shopGiftIconMarketing.gradient;
  }
  const items = [AccessibilityStore];
  let obj2 = { style: tmp.giftButtonContainer, children: items1 };
  let tmp11Result = null != gradient;
  const tmp2Result = require("get initialized");
  const stateFromStores = tmp2Result.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  const tmp8 = closure_15;
  if (tmp11Result) {
    let obj3 = { style: tmp.gradientBackground, useAngle: true, angle: num, angleCenter, colors: gradient.colors };
    num = 360;
    const tmp11 = closure_14;
    const tmp13 = require("LinearGradient");
    if (0 !== gradient.angle) {
      num = gradient.angle;
    }
    tmp11Result = tmp11(tmp13, obj3);
  }
  items1 = [tmp11Result, , ];
  let str = "icon-only";
  const IconButton = tmp2(tmp3[15]).IconButton;
  if (null == gradient) {
    str = variant;
  }
  const obj4 = {
    size: "lg",
    variant: str,
    icon: closure_14(GiftIcon, { size: "md", color: TEXT_STRONG }),
    onPress() {
      if (onTrackPress != null) {
        tmp(constants.SEND_AS_GIFT);
      }
      const obj = ActionSheetActionCreatorsDefault;
      obj.hideAllActionSheets();
      const obj2 = openGiftModal;
      const obj3 = { skuId: require.skuId, analyticsLocations: importDefault };
      obj2.openShopGiftModal(obj3);
    },
    accessibilityLabel: intl.string(require("intl").t.PEjaCx)
  };
  GiftIcon = tmp2(tmp3[16]).GiftIcon;
  const colors = require("native").colors;
  if ("primary" === variant) {
    TEXT_STRONG = colors.WHITE;
    tmp17 = tmp16;
  } else {
    TEXT_STRONG = colors.TEXT_STRONG;
    tmp17 = tmp16;
  }
  intl = tmp2(tmp3[19]).intl;
  items1[1] = closure_14(IconButton, obj4);
  let tmp15Result = null != trinketAnimationUrl;
  if (tmp15Result) {
    const obj5 = { style: tmp.trinketAnimation, pointerEvents: "none", children: closure_14(tmp17(onTrackPress[20]), obj6) };
    obj6 = { source: obj7, style: tmp.trinketAnimationImage, resizeMode: "contain", enableAnimation: !stateFromStores, accessible: false };
    obj7 = { uri: trinketAnimationUrl };
    tmp15Result = tmp15(tmp9, obj5);
  }
  items1[2] = tmp15Result;
  return tmp8(View, obj2);
}
function VCButton(balance) {
  let canAfford;
  let intl;
  let modalKey;
  let obj6;
  let obj8;
  let orbsButtonText;
  let price;
  let stageCollectibleChangeForEditProfile;
  let str;
  balance = balance.balance;
  const product = balance.product;
  importDefault = product;
  let flag = balance.hasShopDiscount;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = balance.shouldPrioritizeFiat;
  if (flag2 === undefined) {
    flag2 = false;
  }
  ({ onTrackPress: dependencyMap, stageCollectibleChangeForEditProfile } = balance);
  let color;
  navigation = undefined;
  let analyticsLocations;
  let closure_8;
  const tmp = closure_19();
  react = tmp;
  const tmp2 = balance;
  let obj = balance(9751);
  const virtualCurrencyData = obj.useVirtualCurrencyData(product, flag);
  ({ price, canAfford } = virtualCurrencyData);
  let obj2 = balance(9769);
  let isDisabled = obj2.useProductDisableState(product.skuId).isDisabled;
  let obj3 = balance(9062);
  const isPartiallyOwnedBundle = obj3.useProductPurchaseState(product).isPartiallyOwnedBundle;
  if (!isDisabled) {
    isDisabled = !canAfford;
  }
  if (!isDisabled) {
    isDisabled = isPartiallyOwnedBundle;
  }
  if (isDisabled) {
    str = "secondary";
  } else {
    str = "primary";
  }
  const tmp2Result = tmp2(5945);
  color = tmp2Result.useButtonTextColorStyles(str);
  const tmp2Result2 = tmp2(1509);
  navigation = tmp2Result2.useNavigation();
  analyticsLocations = useAnalyticsLocationsDefault().analyticsLocations;
  let items = [navigation, product, balance, analyticsLocations, stageCollectibleChangeForEditProfile];
  closure_8 = react.useCallback(() => {
    let constants3;
    let orbBalancePriorToPurchase;
    let obj = ActionSheetActionCreatorsDefault;
    obj.hideAllActionSheets();
    let obj2 = ModalActionCreatorsDefault;
    let obj3 = {
      skuId: importDefault.skuId,
      analyticsLocations,
      onCheckoutSuccess(entitlements) {
        let flag;
        entitlements = entitlements.entitlements;
        let obj = balance(dependencyMap[30]);
        const collectiblesPurchases = obj.fetchCollectiblesPurchases();
        const obj2 = ModalActionCreatorsDefault;
        obj2.popWithKey(ORB_CHECKOUT_MODAL);
        if (product.skuId === constants.ORB_PROFILE_BADGE) {
          const obj3 = {
            modalKey,
            onPressViewBadge() {
                return navigation.navigate(constants3.YOU, { showOrbsBadgeCoachmark: true });
              },
            orbBalancePriorToPurchase
          };
          const tmp4Result = ModalActionCreatorsDefault;
          tmp4Result.pushLazy(balance(dependencyMap[29])(dependencyMap[31], dependencyMap.paths), obj3, modalKey);
        } else {
          const ALL = tmp(tmp2[32]).FractionalPremiumSKUsSets.ALL;
          if (ALL.has(product.skuId)) {
            const openLazy = ActionSheetActionCreatorsDefault.openLazy;
            const first = entitlements[0];
            const obj4 = {
              skuId: product.skuId,
              consumed: flag,
              onPressExplorePerks() {
                    navigation.navigate(constants2.PREMIUM);
                    const obj = product(closure_2_2[17]);
                    obj.hideActionSheet();
                  },
              onPressViewCredits() {
                    navigation.navigate(constants2.PREMIUM_MANAGE_PLAN);
                    const obj = product(closure_2_2[17]);
                    obj.hideActionSheet();
                  }
            };
            flag = undefined;
            ActionSheetActionCreatorsDefault;
            const tmp11 = balance(dependencyMap[29])(dependencyMap[33], dependencyMap.paths);
            if (first != null) {
              flag = first.consumed;
            }
            if (flag == null) {
              flag = false;
            }
            openLazy(tmp11, "FractionalNitroCollectedActionSheet", obj4);
          } else {
            const obj5 = { product, useCategoryImage: true, showOrbBalancePill: true, orbBalancePriorToPurchase, stageCollectibleChangeForEditProfile };
            const tmp4Result4 = ProductPurchaseSuccessActionCreatorsDefault;
            tmp4Result4.open(obj5);
          }
        }
      }
    };
    obj2.pushLazy(asyncRequire(15275, dependencyMap.paths), obj3, ORB_CHECKOUT_MODAL);
  }, items);
  if (null == price) {
    return null;
  } else {
    const intl2 = tmp2(1114).intl;
    let obj4 = {
      orbPrice: price.amount,
      orbIconHook() {
          const obj = { size: "sm", color: color.color };
          return gesture(OrbsIcon.OrbsIcon, obj, "orbs-icon");
        }
    };
    const formatResult = intl2.format(tmp2(1114).t.JC15qj, obj4);
    const _Array = Array;
    let arr3 = formatResult;
    if (!Array.isArray(formatResult)) {
      const items1 = [formatResult];
      arr3 = items1;
    }
    let tmp7 = color;
    let obj5 = {
      style: tmp.orbsButtonLabel,
      accessibilityLabel: intl.formatToPlainString(tmp2(1114).t.yi41qQ, obj6),
      children: arr3.map((children, index) => {
          let items;
          let tmp7;
          if (typeof children === "string") {
            const obj = { style: items, variant: "body-md/semibold", color: "none", children };
            items = [orbsButtonText.orbsButtonText, color];
            tmp7 = gesture(Text_Text.Text, obj, index);
          } else {
            tmp7 = children;
          }
          return tmp7;
        })
    };
    intl = tmp2(1114).intl;
    obj6 = { orbPrice: price.amount };
    const obj7 = { style: tmp.buttonContainer, children: closure_14(tmp2(5940).BaseTextButton, obj8) };
    obj8 = {
      loading: false,
      textElement: closure_14(color, obj5),
      onPress() {
          if (dependencyMap != null) {
            tmp(constants.BUY_WITH_ORBS);
          }
          closure_8();
        },
      disabled: isDisabled,
      size: "lg",
      variant: str,
      grow: true
    };
    return closure_14(color, obj7);
  }
}
function PurchaseDisclaimer(arg0) {
  let buyButtonLabel;
  let product;
  ({ product, buyButtonLabel } = arg0);
  const Text = Text_Text.Text;
  let children = product.type !== CollectiblesItemType.CollectiblesItemType.EXTERNAL_SKU;
  const tmp = gesture;
  if (children) {
    const intl = tmp2(1114).intl;
    const obj = { buyButtonLabel, paidServiceTermURL: constants2.PAID_TERMS };
    children = intl.format(tmp2(1114).t.iIglwJ, obj);
  }
  return tmp(Text, { variant: "footnote/normal", color: "text-muted", children });
}
let react = react_mod;
const View = react_native.View;
({ EXTERNAL_PRODUCT_SKU_IDS: metroImportAll, ShopCtaEnum: c9 } = CollectiblesShopConstants);
({ MarketingURLs: c10, UserSettingsSections: unpackModuleId } = Constants);
const RootNavigatorScreen = MainTabsConstants.RootNavigatorScreen;
const PremiumTypes = PremiumConstants.PremiumTypes;
({ jsx: closure_14, jsxs: closure_15 } = Fragment);
const ORB_BADGE_COLLECTED_MODAL = "ORB_BADGE_COLLECTED_MODAL";
const ORB_CHECKOUT_MODAL = "ORB_CHECKOUT_MODAL";
const angleCenter = { x: 0.5, y: 0.5 };
let createStyles = createStyles_mod;
let obj = { container: obj2, purchaseSection: obj3, buttonContainer: obj4, orbsButtonLabel: { flexDirection: "row", alignItems: "center" }, orbsButtonText: { flexShrink: 1 }, trinketAnimation: { position: "absolute", top: -8, left: -8, width: 64, height: 64 }, trinketAnimationImage: { flex: 1 }, giftButtonContainer: { alignSelf: "center" }, gradientBackground: rect };
obj2 = { backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND, paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj3 = { gap: nativeDefault.space.PX_12 };
obj4 = { flexDirection: "row", gap: nativeDefault.space.PX_12 };
rect = { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, borderRadius: nativeDefault.modules.button.BORDER_RADIUS_LG };
let closure_19 = createStyles(obj);
let result = size.fileFinishedImporting("modules/collectibles/native/ProductDetailsActionSheetPurchaseSection.tsx");

export default function ProductDetailsActionSheetPurchaseSection(product) {
  let _undefined;
  let _undefined2;
  let analyticsLocations;
  let c5;
  let c6;
  let canUseNow;
  let intl7;
  let intl8;
  let intl9;
  let isApplying;
  let isBuying;
  let isPartiallyOwnedBundle;
  let isPurchased;
  let items3;
  let items4;
  let items5;
  let onTrackPress;
  let str2;
  let tmp22Result1;
  product = product.product;
  require = product;
  ({ analyticsLocations, isBuying, onStartPurchase: importDefault, onTrackPress } = product);
  const stageCollectibleChangeForEditProfile = product.stageCollectibleChangeForEditProfile;
  let nativePaymentsConnected;
  c5 = undefined;
  c6 = undefined;
  let handleClaim;
  const tmp = closure_19();
  let obj = require("useCurrentUser");
  const currentUser = obj.useCurrentUser();
  let obj2 = require("useProductPurchaseState");
  const productPurchaseState = obj2.useProductPurchaseState(product);
  ({ isPartiallyOwnedBundle, isPurchased } = productPurchaseState);
  let obj3 = require("get initialized");
  let items = [handleClaim];
  const items1 = [product];
  const first = nativePaymentsConnected(obj3.useStateFromStoresArray(items, () => {
    const items = [CollectiblesPurchaseStore.isClaiming === require.skuId];
    return items;
  }, items1), 1)[0];
  const obj4 = require("useIsPremiumSubscriber");
  const isPremiumSubscriber = obj4.useIsPremiumSubscriber(PremiumTypes.TIER_2);
  const tmp8 = importDefault;
  const obj5 = require("PremiumUtils");
  const canUseShopDiscountsResult = obj5.canUseShopDiscounts(currentUser);
  const obj6 = require("CollectiblesUtils");
  const result = obj6.isPremiumCollectiblesProduct(product);
  const obj7 = require("CollectiblesUtils");
  const result1 = obj7.isFreeCollectiblesProduct(product);
  const obj8 = require("CollectiblesProductUtils");
  const result2 = obj8.isOrbsExclusiveProduct(product);
  const obj9 = require("module_9752");
  const balance = obj9.useFetchVirtualCurrencyBalance().balance;
  const obj10 = require("NativePaymentHooks");
  nativePaymentsConnected = obj10.useNativeIAPPayments().nativePaymentsConnected;
  const obj11 = require("ShopStandalonePdpMobileExperiment");
  let closure_4 = obj11.useIsShopStandalonePdpMobileEnabled("product_details_action_sheet");
  const obj12 = require("useVirtualCurrencyData");
  let canAfford = obj12.useVirtualCurrencyData(product, canUseShopDiscountsResult).canAfford;
  const obj13 = require("CollectiblesPromotionDiscountCtaUtils");
  const discountPromotionPurchaseCtaText = obj13.useDiscountPromotionPurchaseCtaText(product);
  const obj14 = require("useTargetedOfferPromotion");
  const isFiatExclusiveTargetedOfferPromotion = obj14.useIsFiatExclusiveTargetedOfferPromotion(product);
  if (canAfford) {
    canAfford = !isFiatExclusiveTargetedOfferPromotion;
  }
  const tmp2Result = require("useHandleUseNow");
  const handleUseNow = tmp2Result.useHandleUseNow({ product, analyticsLocations, stageCollectibleChangeForEditProfile });
  ({ handleUseNow: c5, handleEditProfile: c6, isApplying, canUseNow } = handleUseNow);
  const tmp2Result3 = require("useHandleClaim");
  handleClaim = tmp2Result3.useHandleClaim({ product, stageCollectibleChangeForEditProfile }).handleClaim;
  const tmp2Result4 = require("useCanGiftProduct");
  let canGiftProduct = tmp2Result4.useCanGiftProduct(product);
  let PX_16 = tmp8(tmp3[52])().bottom;
  const items2 = [tmp.container, ];
  if (PX_16 == null) {
    PX_16 = tmp8(tmp3[11]).space.PX_16;
  }
  const obj15 = { style: items2, children: tmp22Result1 };
  items2[1] = { paddingBottom: PX_16 };
  if (isPurchased) {
    let tmp33Result = product.type !== tmp2(tmp3[38]).CollectiblesItemType.EXTERNAL_SKU;
    if (tmp33Result) {
      let obj18;
      const obj16 = { style: tmp.buttonContainer, children: items3 };
      const Button3 = tmp2(tmp3[53]).Button;
      const tmp33 = closure_15;
      if (canUseNow) {
        const obj17 = {
          loading: isApplying,
          text: intl9.string(require("intl").t.MAS7uK),
          onPress() {
                  if (onTrackPress != null) {
                    tmp(constants.USE_NOW);
                  }
                  _undefined();
                },
          size: "lg",
          grow: true
        };
        intl9 = tmp2(tmp3[19]).intl;
        obj18 = obj17;
      } else {
        obj18 = {
          text: intl8.string(tmp2(onTrackPress[19]).t["2p2aYz"]),
          onPress() {
                  if (onTrackPress != null) {
                    tmp(constants.EDIT_PROFILE);
                  }
                  _undefined2();
                },
          size: "lg",
          grow: true
        };
        intl8 = tmp2(tmp3[19]).intl;
      }
      items3 = [closure_14(Button3, obj18), ];
      if (canGiftProduct) {
        const obj19 = { product, analyticsLocations, onTrackPress };
        canGiftProduct = tmp17(GiftButton, obj19);
      }
      items3[1] = canGiftProduct;
      tmp33Result = tmp33(tmp18, obj16);
    }
    tmp22Result1 = tmp33Result;
  } else {
    if (result) {
      if (!isPremiumSubscriber) {
        if (!result1) {
          const obj20 = { onTrackPress };
          tmp22Result1 = tmp17(tmp2(tmp3[54]).UnlockWithNitroButton, obj20);
        }
      }
    }
    if (!result1) {
      let tmp20 = discountPromotionPurchaseCtaText;
      if (null == discountPromotionPurchaseCtaText) {
        let stringResult;
        if (product.type === require("CollectiblesItemType").CollectiblesItemType.BUNDLE) {
          const intl6 = tmp2(tmp3[19]).intl;
          stringResult = intl6.string(tmp2(tmp3[19]).t.V1AWw0);
        } else if (product.type === require("CollectiblesItemType").CollectiblesItemType.PROFILE_EFFECT) {
          const intl5 = tmp2(tmp3[19]).intl;
          stringResult = intl5.string(tmp2(tmp3[19]).t.kAeDcK);
        } else if (product.type === require("CollectiblesItemType").CollectiblesItemType.NAMEPLATE) {
          const intl4 = tmp2(tmp3[19]).intl;
          stringResult = intl4.string(tmp2(tmp3[19]).t.H3vhqU);
        } else if (product.type === require("CollectiblesItemType").CollectiblesItemType.AVATAR_DECORATION) {
          const intl3 = tmp2(tmp3[19]).intl;
          stringResult = intl3.string(tmp2(tmp3[19]).t.AQ0Veg);
        } else if (product.type === require("CollectiblesItemType").CollectiblesItemType.PROFILE_FRAME) {
          let intl2 = tmp2(tmp3[19]).intl;
          stringResult = intl2.string(tmp2(tmp3[19]).t.BlSW1e);
        } else {
          let intl = tmp2(tmp3[19]).intl;
          stringResult = intl.string(tmp2(tmp3[19]).t.AQ0Veg);
        }
        tmp20 = stringResult;
      }
      let tmp17Result5 = canAfford;
      const obj21 = { style: tmp.purchaseSection, children: items4 };
      if (tmp17Result5) {
        const obj22 = { product, hasShopDiscount: canUseShopDiscountsResult, balance, onTrackPress, stageCollectibleChangeForEditProfile };
        tmp17Result5 = tmp17(VCButton, obj22);
      }
      items4 = [tmp17Result5, , , ];
      let tmp22Result = !result2;
      if (tmp22Result) {
        const obj23 = { style: tmp.buttonContainer, children: items5 };
        const obj24 = {
          loading: isBuying,
          text: tmp20,
          onPress() {
                  let intl;
                  let intl2;
                  if (onTrackPress != null) {
                    tmp(constants.BUY_WITH_FIAT);
                  }
                  const tmp4 = closure_4;
                  if (tmp4) {
                    const tmp5 = nativePaymentsConnected;
                    if (!tmp5) {
                      const captureMessage = SentryUtilsDefault.captureMessage;
                      SentryUtilsDefault;
                      const obj = PlatformUtils;
                      const text = `collectibles mobile shop failed to connect to native payments isIOS: ${obj.isIOS()}`;
                      const obj2 = { tags: { source: "standalone_pdp" } };
                      captureMessage(`${`collectibles mobile shop failed to connect to native payments isIOS: ${obj.isIOS()}`} isStable: ${ReleaseChannelUtils.isStable}`, obj2);
                      const obj3 = { title: intl.string(intl10.t.zrhHH3), body: intl2.string(intl10.t.PjfUXe), hideActionSheet: false };
                      const show = actions_AlertActionCreatorsDefault.show;
                      actions_AlertActionCreatorsDefault;
                      intl = intl10.intl;
                      intl2 = intl10.intl;
                      show(obj3);
                    }
                  }
                  importDefault();
                },
          disabled: isPartiallyOwnedBundle,
          variant: str2,
          size: "lg",
          grow: true
        };
        const Button = tmp2(tmp3[53]).Button;
        if (!isPartiallyOwnedBundle) {
          isPartiallyOwnedBundle = isBuying;
        }
        let str = "primary";
        str2 = "primary";
        if (canAfford) {
          str2 = "secondary";
        }
        items5 = [closure_14(Button, obj24), ];
        let tmp17Result6 = canGiftProduct;
        if (tmp17Result6) {
          const obj25 = { product, analyticsLocations, variant: str, onTrackPress };
          const tmp27 = GiftButton;
          if (canAfford) {
            str = "secondary";
          }
          tmp17Result6 = tmp17(tmp27, obj25);
        }
        items5[1] = tmp17Result6;
        tmp22Result = tmp22(tmp18, obj23);
      }
      items4[1] = tmp22Result;
      let tmp17Result7 = !canAfford;
      if (tmp17Result7) {
        const obj26 = { product, hasShopDiscount: canUseShopDiscountsResult, balance, shouldPrioritizeFiat: isFiatExclusiveTargetedOfferPromotion, onTrackPress, stageCollectibleChangeForEditProfile };
        tmp17Result7 = tmp17(VCButton, obj26);
      }
      items4[2] = tmp17Result7;
      let tmp17Result8 = !result2;
      if (tmp17Result8) {
        const obj27 = { product, buyButtonLabel: tmp20 };
        tmp17Result8 = tmp17(PurchaseDisclaimer, obj27);
      }
      items4[3] = tmp17Result8;
      tmp22Result1 = tmp22(tmp18, obj21);
    }
    const obj28 = {
      text: intl7.string(require("intl").t.zp6caO),
      loading: first,
      onPress() {
          if (onTrackPress != null) {
            tmp(constants.ADD_TO_COLLECTION);
          }
          handleClaim();
        },
      size: "lg",
      grow: true
    };
    const Button2 = tmp2(tmp3[53]).Button;
    intl7 = tmp2(tmp3[19]).intl;
    tmp22Result1 = tmp17(Button2, obj28);
  }
  return closure_14(c5, obj15);
};
