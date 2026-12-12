// Module ID: 10556
// Function ID: 10557
// Name: SocialLayerStorefrontProductDetailsModal
// Dependencies: [32, 19, 17, 6629, 7753, 10557, 1071, 21, 671, 575, 5244, 6943, 10558, 8953, 5958, 5762, 1113, 10559, 1188, 2159, 5992, 1634, 9966, 10132, 504, 7673, 7670, 7751, 7694, 5771, 1258, 10555, 10427, 1381, 2193, 10560, 8735, 10561, 10562, 10563, 10565, 7756, 8868, 10568, 4251, 5776, 8105, 8654, 10571, 6892, 6941, 5789, 10573, 2]
// Exports: default

// Module 10556 (SocialLayerStorefrontProductDetailsModal)
import nativeDefault from "native" /* 575 */;
import intl5 from "intl" /* 1113 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import StringUtils from "StringUtils" /* 2159 */;
import BillingPlatformUtils from "BillingPlatformUtils" /* 2193 */;
import Text_Text from "Text/Text" /* 5762 */;
import FastImageDefault from "FastImage" /* 5958 */;
import StoreUtils from "StoreUtils" /* 5992 */;
import XSmallIcon from "XSmallIcon" /* 6941 */;
import NavigatorConstants from "NavigatorConstants" /* 6943 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7694 */;
import SlayerStorefrontUtils from "SlayerStorefrontUtils" /* 7751 */;
import common_Video from "common/Video" /* 8953 */;
import SocialLayerStorefrontActionCreators from "SocialLayerStorefrontActionCreators" /* 10427 */;
import SocialLayerStorefrontNativeActionCreators from "SocialLayerStorefrontNativeActionCreators" /* 10555 */;
import SocialLayerStorefrontAnalyticsConstants from "SocialLayerStorefrontAnalyticsConstants" /* 10557 */;
import carouselMediaItems from "carouselMediaItems" /* 10558 */;
import StorefrontNativeUtils from "StorefrontNativeUtils" /* 10559 */;
import redirectToSlayerStorefrontWebDefault from "redirectToSlayerStorefrontWeb" /* 10560 */;
import NativePaymentContext from "NativePaymentContext" /* 10573 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import SKUStore from "SKUStore" /* 6629 */;
import SocialLayerStorefrontStore from "SocialLayerStorefrontStore" /* 7753 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import module_671_mod from "module_671" /* 671 */;
import createStyles_mod from "createStyles" /* 5244 */;
import size_mod from "module_2" /* 2 */;

let dependencyMap;

let closure_12;
let closure_14;
let closure_15;
let hasOwnProperty;
let map1;
let metroImportDefault;
let metroRequire;
let obj10;
let obj11;
let obj12;
let obj13;
let obj14;
let obj15;
let obj16;
let obj17;
let obj18;
let obj19;
let obj2;
let obj20;
let obj21;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let obj9;
let size;
let size1;
let unpackModuleId;
function HeroMedia(arg0) {
  let items1;
  let landscape;
  let mediaItem;
  let obj10;
  let obj11;
  let obj3;
  let obj4;
  let obj7;
  let obj9;
  let tmp6;
  ({ mediaItem, landscape } = arg0);
  const tmp = closure_18();
  const items = [tmp.hero, ];
  if (landscape) {
    landscape = tmp.heroLandscape;
  }
  items[1] = landscape;
  if ("video" === mediaItem.type) {
    const obj2 = { style: items, children: gesture(common_Video.VideoComponent, obj3) };
    obj3 = { source: obj4, poster: mediaItem.videoThumbnailSrc, muted: true, resizeMode: "cover", style: tmp.heroImage };
    obj4 = { uri: mediaItem.src };
    tmp6 = gesture(metroImportDefault, obj2);
  } else if (null != mediaItem.backgroundSrc) {
    const obj6 = { source: obj7, style: metroRequire.absoluteFill, resizeMode: "cover" };
    const obj5 = { style: items, children: items1 };
    obj7 = { uri: mediaItem.backgroundSrc };
    items1 = [gesture(FastImageDefault, obj6), ];
    const obj8 = { source: obj9, style: tmp.heroImage, resizeMode: "cover" };
    obj9 = { uri: mediaItem.src };
    items1[1] = gesture(FastImageDefault, obj8);
    tmp6 = closure_15(metroImportDefault, obj5);
  } else {
    const obj = { style: items, children: gesture(FastImageDefault, obj10) };
    obj10 = { source: obj11, style: tmp.heroImage, resizeMode: "cover" };
    obj11 = { uri: mediaItem.src };
    tmp6 = gesture(metroImportDefault, obj);
  }
  return tmp6;
}
function InGameItemTag() {
  let intl;
  const obj = { variant: "body-sm/medium", color: "text-muted", children: intl.string(intl5.t.V91tvy) };
  const Text = Text_Text.Text;
  intl = intl5.intl;
  return gesture(Text, obj);
}
function ProductPriceSection(sku) {
  let items;
  let obj5;
  sku = sku.sku;
  const tmp = closure_18();
  const obj = StorefrontNativeUtils;
  const obj2 = { sku, priceSetAssignmentPurchaseType: map1.DEFAULT };
  const userPrice = obj.useFormattedSKUPrice(obj2).userPrice;
  let tmp4 = null;
  if (null != userPrice) {
    const obj3 = { style: tmp.priceSection, children: items };
    items = [gesture(InGameItemTag, {}), ];
    const obj4 = { style: tmp.priceRow, children: gesture(Text_Text.Text, obj5) };
    obj5 = { variant: "body-md/semibold", color: "mobile-text-heading-primary", children: userPrice };
    items[1] = gesture(metroImportDefault, obj4);
    tmp4 = closure_15(metroImportDefault, obj3);
  }
  return tmp4;
}
function BundleThumbnailRow(trackPDPClick) {
  let intl;
  let items1;
  let mediaItems;
  let onSelectIndex;
  let thumbnail;
  ({ items: require, mediaItems, selectedIndex: importDefault, onSelectIndex } = trackPDPClick);
  trackPDPClick = trackPDPClick.trackPDPClick;
  const tmp = closure_18();
  react = tmp;
  let items = [onSelectIndex, trackPDPClick];
  let closure_5 = react.useCallback((arg0) => {
    trackPDPClick(SlayerShopPDPCTAType.CAROUSEL_ITEM);
    onSelectIndex(arg0);
  }, items);
  let obj = { style: tmp.section, children: items1 };
  let obj2 = { variant: "body-xs/semibold", color: "text-muted", children: intl.string(require("intl").t.U7DAV9) };
  const Text = require("Text/Text").Text;
  intl = require("intl").intl;
  items1 = [closure_14(Text, obj2), ];
  let obj3 = {
    horizontal: true,
    showsHorizontalScrollIndicator: false,
    contentContainerStyle: tmp.bundleThumbnailRow,
    children: mediaItems.map((item, index) => {
      let items;
      let obj2;
      let obj3;
      let obj4;
      let tmp10;
      let tmp4Result;
      let tmp9;
      require = index;
      let label;
      const PressableOpacity = require("native").PressableOpacity;
      const tmp2 = importDefault;
      const tmp4 = require;
      if (require[index] != null) {
        label = tmp.label;
      }
      if (label == null) {
        let title;
        if (require[index] != null) {
          title = tmp.title;
        }
        label = title;
      }
      let thumbnailInnerSelected = index === tmp2;
      const obj = {
        accessibilityRole: "button",
        accessibilityLabel: label,
        accessibilityState: { selected: thumbnailInnerSelected },
        onPress() {
          return closure_5(index);
        },
        style: items,
        children: closure_1_14(tmp9, obj2)
      };
      items = [thumbnail.thumbnail, thumbnailInnerSelected && thumbnail.thumbnailSelected];
      const items1 = [thumbnail.thumbnailInner, ];
      tmp9 = closure_1_7;
      if (thumbnailInnerSelected) {
        thumbnailInnerSelected = tmp8.thumbnailInnerSelected;
      }
      items1[1] = thumbnailInnerSelected;
      obj2 = { style: items1, children: closure_1_14(tmp10, obj3) };
      obj3 = { source: obj4, style: thumbnail.thumbnailImage, resizeMode: "cover" };
      obj4 = { uri: tmp4Result.getThumbnailSrc(item) };
      tmp10 = require("FastImage");
      tmp4Result = tmp4(onSelectIndex[12]);
      return closure_1_14(PressableOpacity, obj, index);
    })
  };
  items1[1] = closure_14(closure_5, obj3);
  return closure_15(closure_7, obj);
}
function SKUNameAndDescriptionSection(sku) {
  let items;
  sku = sku.sku;
  let tmp5Result = null;
  const tmp = closure_18();
  const obj = StringUtils;
  if (!obj.isNullOrEmpty(sku.name)) {
    const obj2 = { style: tmp.section, children: items };
    const obj3 = { variant: "heading-xl/semibold", color: "mobile-text-heading-primary", children: sku.name };
    items = [gesture(Text_Text.Heading, obj3), ];
    const tmp2Result = StringUtils;
    let tmp7Result = !tmp2Result.isNullOrEmpty(sku.description);
    tmp2Result.isNullOrEmpty(sku.description);
    const tmp5 = closure_15;
    const tmp6 = metroImportDefault;
    const tmp7 = gesture;
    if (tmp7Result) {
      const obj4 = { variant: "body-md/medium", color: "text-muted", children: sku.description };
      tmp7Result = tmp7(tmp2(5762).Text, obj4);
    }
    items[1] = tmp7Result;
    tmp5Result = tmp5(tmp6, obj2);
  }
  return tmp5Result;
}
function ItemDetailsSection(selectedItem) {
  let items;
  let items1;
  let obj7;
  selectedItem = selectedItem.selectedItem;
  const applicationId = selectedItem.applicationId;
  const tmp = closure_18();
  let assetURL = null;
  if (null != selectedItem.labelIconAssetId) {
    const obj = StoreUtils;
    assetURL = obj.getAssetURL(applicationId, selectedItem.labelIconAssetId);
  }
  let trimmed;
  if (selectedItem.title != null) {
    trimmed = str.trim();
  }
  let trimmed1;
  if (selectedItem.label != null) {
    trimmed1 = str2.trim();
  }
  let trimmed2;
  if (selectedItem.description != null) {
    trimmed2 = str3.trim();
  }
  const obj2 = StringUtils;
  if (obj2.isNullOrEmpty(trimmed)) {
    let tmp11Result2;
    const tmp8Result = StringUtils;
    if (tmp8Result.isNullOrEmpty(trimmed1)) {
      tmp11Result2 = null;
      StringUtils;
    }
    return tmp11Result2;
  }
  const obj3 = { style: tmp.section, children: items };
  const tmp8Result6 = StringUtils;
  let tmp14 = !tmp8Result6.isNullOrEmpty(trimmed);
  tmp8Result6.isNullOrEmpty(trimmed);
  if (tmp14) {
    const obj4 = { variant: "heading-sm/semibold", color: "mobile-text-heading-primary", children: trimmed };
    tmp14 = gesture(tmp8(5762).Heading, obj4);
  }
  items = [tmp14, , ];
  const tmp8Result7 = StringUtils;
  let tmp11Result = !tmp8Result7.isNullOrEmpty(trimmed1);
  tmp8Result7.isNullOrEmpty(trimmed1);
  if (tmp11Result) {
    let tmp18 = null != assetURL;
    const obj5 = { style: tmp.labelRow, children: items1 };
    if (tmp18) {
      const obj6 = { source: obj7, style: tmp.labelIcon };
      obj7 = { uri: assetURL };
      tmp18 = gesture(FastImageDefault, obj6);
    }
    items1 = [tmp18, ];
    const obj8 = { variant: "body-sm/medium", color: "text-muted", children: trimmed1 };
    items1[1] = gesture(Text_Text.Text, obj8);
    tmp11Result = tmp11(tmp12, obj5);
  }
  items[1] = tmp11Result;
  const tmp8Result8 = StringUtils;
  let tmp23 = !tmp8Result8.isNullOrEmpty(trimmed2);
  tmp8Result8.isNullOrEmpty(trimmed2);
  if (tmp23) {
    const obj9 = { variant: "body-md/medium", color: "text-default", children: trimmed2 };
    tmp23 = gesture(tmp8(5762).Text, obj9);
  }
  items[2] = tmp23;
  tmp11Result2 = tmp11(tmp12, obj3);
}
function SocialLayerStorefrontProductDetailsModal(skuId) {
  let Button;
  let GOOGLE;
  let _undefined;
  let _undefined2;
  let _undefined3;
  let applicationId4;
  let arr8;
  let arr9;
  let c10;
  let c11;
  let c12;
  let closeButtonIcon;
  let intl;
  let intl2;
  let intl3;
  let items11;
  let items13;
  let items14;
  let items15;
  let items17;
  let items18;
  let items19;
  let items20;
  let items21;
  let items22;
  let items23;
  let items24;
  let items25;
  let items26;
  let items27;
  let items28;
  let mobileFinePrintMessageForApplication;
  let name;
  let obj20;
  let obj7;
  let obj8;
  let productLine;
  let tmp31;
  let tmp33;
  let tmp35;
  let tmp48;
  let tmp75;
  let type;
  const f99853 = () => {
    let result;
    let applicationId1;
    if (stateFromStores != null) {
      applicationId1 = tmp.applicationId;
    }
    if (null == applicationId1) {
      const items = [[], []];
      result = items;
    } else {
      const tenantMetadata = tmp.tenantMetadata;
      let carouselItems;
      const convertCarouselItemsToMediaItems = carouselMediaItems.convertCarouselItemsToMediaItems;
      const tmp8 = require;
      if (tenantMetadata != null) {
        const socialLayer = tenantMetadata.socialLayer;
        if (socialLayer != null) {
          carouselItems = socialLayer.carouselItems;
        }
      }
      if (carouselItems == null) {
        carouselItems = [];
      }
      const applicationId = tmp.applicationId;
      const obj = { heroWidth: tmp8(10558).MOBILE_HERO_WIDTH_PX };
      result = convertCarouselItemsToMediaItems(carouselItems, applicationId, stateFromStores2, obj);
    }
    return result;
  };
  skuId = skuId.skuId;
  const analyticsLocations = skuId.analyticsLocations;
  let stateFromStores2;
  let memo1;
  let trackPDPClick;
  let skuAssets;
  c10 = undefined;
  c11 = undefined;
  c12 = undefined;
  let ref;
  let tmp = closure_18();
  dependencyMap = tmp;
  let tmp2 = analyticsLocations;
  const rect = analyticsLocations(1634)();
  let tmp4 = skuId;
  let obj = skuId(9966);
  const isScreenLandscape = obj.useIsScreenLandscape();
  let obj2 = analyticsLocations(10132);
  const mobileStoreFront = obj2.useMobileStoreFront();
  let items = [trackPDPClick];
  const tmp7 = trackPDPClick;
  const obj3 = skuId(504);
  const stateFromStores = obj3.useStateFromStores(items, () => SKUStore.get(skuId));
  let items1 = [trackPDPClick];
  const obj4 = skuId(504);
  const stateFromStores1 = obj4.useStateFromStores(items1, () => {
    const tmp2 = SKUStore.isFetching(skuId) || SKUStore.didFetchingSkuFail(skuId);
    return tmp2;
  });
  let tmp10 = skuId(7673);
  let applicationId1;
  const useGetOrFetchApplication = tmp10.useGetOrFetchApplication;
  if (stateFromStores != null) {
    applicationId1 = stateFromStores.applicationId;
  }
  const getOrFetchApplication = useGetOrFetchApplication(applicationId1);
  let tmp14 = getOrFetchApplication;
  const tmp2Result = tmp2(7670);
  if (getOrFetchApplication == null) {
    tmp14 = null;
  }
  const hasAlreadyLinked = tmp2Result(tmp14).hasAlreadyLinked;
  let tmp4Result = tmp4(504);
  const items2 = [skuAssets];
  stateFromStores2 = tmp4Result.useStateFromStores(items2, () => skuAssets.getSkuAssets());
  const items3 = [stateFromStores];
  const memo = stateFromStores.useMemo(() => {
    const obj = SlayerStorefrontUtils;
    return obj.getCardImageURL(stateFromStores);
  }, items3);
  const tmp18 = mobileStoreFront(stateFromStores.useState(0), 2);
  const first = tmp18[0];
  const items4 = [analyticsLocations];
  const tmp20 = tmp18[1];
  memo1 = stateFromStores.useMemo(() => {
    let items = analyticsLocations;
    if (analyticsLocations == null) {
      items = [];
    }
    const items1 = [...items, AnalyticsLocationDefault.SLAYER_STOREFRONT_NATIVE_PDP];
    return items1;
  }, items4);
  tmp2(5771)(() => {
    let applicationId;
    const tmp = AnalyticsUtilsDefault;
    const track = tmp.track;
    const OPEN_MODAL = unpackModuleId.OPEN_MODAL;
    const obj = { location_stack: memo1, type: SocialLayerStorefrontNativeActionCreators.SOCIAL_LAYER_STOREFRONT_PRODUCT_DETAILS_MODAL_KEY, sku_id: skuId, application_id: applicationId };
    applicationId = undefined;
    if (stateFromStores != null) {
      applicationId = stateFromStores.applicationId;
    }
    track(OPEN_MODAL, obj);
  });
  const items5 = [skuId, , ];
  let applicationId2;
  const useCallback = stateFromStores.useCallback;
  if (stateFromStores != null) {
    applicationId2 = stateFromStores.applicationId;
  }
  items5[1] = applicationId2;
  items5[2] = memo1;
  trackPDPClick = useCallback((cta_type) => {
    let applicationId;
    const obj = { slayer_storefront_session_id: "t", sku_id: skuId, guild_id: true, application_id: applicationId, cta_type, location_stack: memo1 };
    applicationId = undefined;
    const track = AnalyticsUtilsDefault.track;
    const SLAYER_STOREFRONT_PDP_ELEMENT_CLICKED = unpackModuleId.SLAYER_STOREFRONT_PDP_ELEMENT_CLICKED;
    AnalyticsUtilsDefault;
    if (stateFromStores != null) {
      applicationId = stateFromStores.applicationId;
    }
    track(SLAYER_STOREFRONT_PDP_ELEMENT_CLICKED, obj);
  }, items5);
  const items6 = [stateFromStores, stateFromStores2];
  [arr8, arr9] = mobileStoreFront(stateFromStores.useMemo(f99853, items6), 2);
  let num = 0;
  mobileStoreFront(stateFromStores.useMemo(f99853, items6), 2);
  if (first < arr9.length) {
    num = first;
  }
  let tmp27 = arr8[num];
  if (tmp27 == null) {
    tmp27 = null;
  }
  let tmp28 = arr9[num];
  if (tmp28 == null) {
    tmp28 = null;
  }
  let num2;
  if (stateFromStores != null) {
    let tenantMetadata = stateFromStores.tenantMetadata;
    if (tenantMetadata != null) {
      let socialLayer = tenantMetadata.socialLayer;
      if (socialLayer != null) {
        let carouselItems = socialLayer.carouselItems;
        if (carouselItems != null) {
          num2 = carouselItems.length;
        }
      }
    }
  }
  if (num2 == null) {
    num2 = 0;
  }
  skuAssets = tmp29;
  [tmp31, c10] = mobileStoreFront(stateFromStores.useState(false), 2);
  mobileStoreFront(stateFromStores.useState(false), 2);
  [tmp33, c11] = mobileStoreFront(stateFromStores.useState(false), 2);
  mobileStoreFront(stateFromStores.useState(false), 2);
  [tmp35, c12] = mobileStoreFront(stateFromStores.useState(0), 2);
  mobileStoreFront(stateFromStores.useState(0), 2);
  ref = obj6.useRef(false);
  const items7 = [stateFromStores, stateFromStores2, num2 === arr8.length, stateFromStores1, ];
  let country;
  const useEffect = obj6.useEffect;
  if (mobileStoreFront != null) {
    country = mobileStoreFront.country;
  }
  items7[4] = country;
  const effect = useEffect(() => {
    let APPLE;
    let applicationId;
    let country;
    let id;
    let obj2;
    const tmp2 = null != stateFromStores && null != stateFromStores.applicationId;
    if (tmp2) {
      const current = skuAssets || stateFromStores1 || ref.current;
      if (!current) {
        ref.current = true;
        const obj = { withGoogleSkuIds: obj2.isAndroid(), countryCode: country, paymentGateway: APPLE };
        const fetchSocialLayerStorefrontSkuForApplication = SocialLayerStorefrontActionCreators.fetchSocialLayerStorefrontSkuForApplication;
        ({ applicationId, id } = stateFromStores);
        SocialLayerStorefrontActionCreators;
        country = undefined;
        obj2 = PlatformUtils;
        const tmp5 = require;
        if (mobileStoreFront != null) {
          country = mobileStoreFront.country;
        }
        APPLE = undefined;
        const tmp5Result = tmp5(1381);
        if (tmp5Result.isIOS()) {
          APPLE = _undefined3.APPLE;
        }
        const socialLayerStorefrontSkuForApplication = fetchSocialLayerStorefrontSkuForApplication(applicationId, id, obj);
      }
    }
  }, items7);
  const items8 = [skuId, , ];
  let orbsReward;
  const callback1 = obj6.useCallback(() => {
    _undefined(false);
  }, []);
  const useCallback2 = stateFromStores.useCallback;
  if (stateFromStores != null) {
    orbsReward = stateFromStores.orbsReward;
  }
  items8[1] = orbsReward;
  items8[2] = memo1;
  const items9 = [trackPDPClick, , ];
  let applicationId3;
  const callback2 = useCallback2(() => {
    let orbsReward;
    _undefined(false);
    const obj = { skuId, orbsReward, analyticsLocations: memo1 };
    orbsReward = undefined;
    const openSocialLayerStorefrontProductSelfPurchaseSuccessModal = SocialLayerStorefrontNativeActionCreators.openSocialLayerStorefrontProductSelfPurchaseSuccessModal;
    SocialLayerStorefrontNativeActionCreators;
    if (stateFromStores != null) {
      orbsReward = stateFromStores.orbsReward;
    }
    const result = openSocialLayerStorefrontProductSelfPurchaseSuccessModal(obj);
    result.then(SocialLayerStorefrontNativeActionCreators.closeSocialLayerStorefrontProductDetailsModal);
  }, items8);
  const useCallback3 = stateFromStores.useCallback;
  if (stateFromStores != null) {
    applicationId3 = stateFromStores.applicationId;
  }
  items9[1] = applicationId3;
  items9[2] = skuId;
  const callback3 = useCallback3(() => {
    let tmp = callback(SlayerShopPDPCTAType.BUY_BUTTON);
    let obj = BillingPlatformUtils;
    if (obj.isSocialLayerStorefrontPurchaseSupported()) {
      _undefined2(true);
      _undefined3((arg0) => arg0 + 1);
      _undefined(true);
    } else {
      let applicationId;
      const tmp4 = redirectToSlayerStorefrontWebDefault;
      if (stateFromStores != null) {
        applicationId = stateFromStores.applicationId;
      }
      const obj2 = { applicationId, skuId, source: "SocialLayerStorefrontProductDetailsModal" };
      const tmp4Result = tmp4(obj2);
      tmp4Result.then((result) => {
        const tmp = result;
        if (tmp) {
          const obj = skuId(closeButtonIcon[31]);
          result = obj.closeSocialLayerStorefrontProductDetailsModal();
        }
      });
    }
  }, items9);
  const OTPACOMOrderExperiment = tmp4(8735).OTPACOMOrderExperiment;
  let enabled = OTPACOMOrderExperiment.useConfig({ location: "SocialLayerStorefrontProductDetailsModal" }).enabled;
  const tmp4Result9 = tmp4(10561);
  let isAndroidSlayerOTPOrdersEnabled = tmp4Result9.useIsAndroidSlayerOTPOrdersEnabled("SocialLayerStorefrontProductDetailsModal");
  const tmp44 = tmp2(10562)(stateFromStores, false);
  const items10 = [tmp7];
  const tmp4Result10 = tmp4(504);
  const stateFromStores3 = tmp4Result10.useStateFromStores(items10, () => SKUStore.isFetchingGoogleSkuIds(skuId));
  const tmp4Result11 = tmp4(2193);
  const tmp46 = tmp4Result11.isGooglePlayBillingSupported() && null == tmp44 && stateFromStores3;
  const tmp4Result12 = tmp4(1381);
  if (tmp4Result12.isIOS()) {
    GOOGLE = tmp47.APPLE_ADVANCED_COMMERCE;
    tmp48 = tmp47;
  } else {
    GOOGLE = tmp47.GOOGLE;
    tmp48 = tmp47;
  }
  if (GOOGLE !== tmp48.APPLE_ADVANCED_COMMERCE) {
    if (isAndroidSlayerOTPOrdersEnabled) {
      isAndroidSlayerOTPOrdersEnabled = null != tmp44;
    }
    enabled = isAndroidSlayerOTPOrdersEnabled;
  }
  let tmp50Result = null;
  if (tmp33) {
    const obj5 = { headless: true, paymentGateway: GOOGLE, orderRequired: enabled, skuIds: items11, isGift: false, activeSubscription: null, initialExternalGatewayFacet: tmp44, onOrderRetryCancellation: tmp4(10555).closeSocialLayerStorefrontProductDetailsModal, checkoutAnalyticsFields: obj7, children: closure_14(tmp4(10565).HeadlessSlayerStorefrontPurchaseRunner, obj8) };
    items11 = [skuId];
    obj7 = { is_gift: false, location_stack: memo1, payment_type: "sku", sku_id: skuId, sku_type: type, sku_product_line: productLine, application_id: applicationId4 };
    type = undefined;
    const tmp2Result2 = tmp2(10563);
    if (stateFromStores != null) {
      type = stateFromStores.type;
    }
    productLine = undefined;
    if (stateFromStores != null) {
      productLine = stateFromStores.productLine;
    }
    applicationId4 = undefined;
    if (stateFromStores != null) {
      applicationId4 = stateFromStores.applicationId;
    }
    obj8 = { attempt: tmp35, skuId, sku: stateFromStores, analyticsLocations: memo1, onPurchaseComplete: callback2, onPurchaseError: callback1 };
    tmp50Result = tmp50(tmp2Result2, obj5, skuId);
  }
  const items12 = [skuId, memo1, trackPDPClick];
  if (null == stateFromStores) {
    return null;
  } else {
    let tmp56;
    let tmp70Result2;
    const tmp4Result13 = tmp4(7756);
    let result = tmp4Result13.isSlayerSkuAvailableOnThisPlatform(stateFromStores);
    const intl4 = tmp4(1113).intl;
    const stringResult = intl4.string(tmp4(1113).t.boqtTA);
    const tmp4Result14 = tmp4(2193);
    let result1 = tmp4Result14.isSocialLayerStorefrontGiftingSupported();
    if (null != tmp28) {
      const obj9 = { mediaItem: tmp28, landscape: isScreenLandscape };
      tmp56 = closure_14(HeroMedia, obj9);
    } else {
      tmp56 = null;
      if (null != memo) {
        const obj10 = { sku: stateFromStores };
        tmp56 = closure_14(tmp2(8868), obj10);
      }
    }
    let tmp60 = null;
    if (stateFromStores.exclusive) {
      const obj11 = { style: tmp.exclusiveBadgeContainer, children: closure_14(tmp4(10568).ExclusiveBadge, {}) };
      tmp60 = closure_14(memo1, obj11);
    }
    let tmp63 = null;
    if (arr9.length > 1) {
      const obj12 = { items: arr8, mediaItems: arr9, selectedIndex: num, onSelectIndex: tmp20, trackPDPClick };
      tmp63 = closure_14(BundleThumbnailRow, obj12);
    }
    let applicationId = stateFromStores.applicationId;
    let tmp66 = null;
    if (arr9.length > 1) {
      tmp66 = tmp27;
    }
    let tmp67 = null;
    if (null != tmp66) {
      tmp67 = null;
      if (null != applicationId) {
        const obj13 = { selectedItem: tmp66, applicationId };
        tmp67 = closure_14(ItemDetailsSection, obj13);
      }
    }
    const obj14 = { style: items13, children: items14 };
    items13 = [tmp.footer, ];
    items13[1] = { paddingBottom: rect.bottom + tmp2(575).space.PX_16 };
    const obj15 = { paddingBottom: rect.bottom + tmp2(575).space.PX_16 };
    const obj16 = { sku: stateFromStores };
    items14 = [closure_14(ProductPriceSection, obj16), , , ];
    let tmp72Result = !result;
    if (tmp72Result) {
      const obj17 = { variant: "body-xs/normal", color: "text-muted", style: tmp.availabilityCopy, includeFontPadding: true, children: intl.string(tmp2(4251).gndWN7) };
      const Text = tmp4(5762).Text;
      intl = tmp4(1113).intl;
      tmp72Result = tmp72(Text, obj17);
    }
    items14[1] = tmp72Result;
    const obj18 = { style: tmp.footerButtonRow, children: items15 };
    const obj19 = { style: tmp.buyButton, children: closure_14(Button, obj20) };
    obj20 = { variant: "primary", size: "lg", text: stringResult, loading: tmp75, disabled: tmp31 || tmp46 || !result, onPress: callback3 };
    tmp75 = tmp31;
    Button = tmp4(5776).Button;
    if (!tmp31) {
      tmp75 = tmp46;
    }
    items15 = [closure_14(memo1, obj19), ];
    if (result1) {
      const obj21 = { icon: tmp2(8654), variant: "primary", size: "lg", disabled: tmp31, accessibilityLabel: intl2.string(tmp4(1113).t.QAZA5f), onPress: tmp55 };
      const IconButton = tmp4(8105).IconButton;
      intl2 = tmp4(1113).intl;
      result1 = tmp72(IconButton, obj21);
    }
    items15[1] = result1;
    items14[2] = closure_15(memo1, obj18);
    if (result) {
      const obj22 = {
        style: tmp.legalCopy,
        children: mobileFinePrintMessageForApplication.map((children, index) => {
              const obj = { variant: "body-xs/normal", color: "text-muted", includeFontPadding: true, children };
              return closure_1_14(skuId(closeButtonIcon[15]).Text, obj, index);
            })
      };
      const getMobileFinePrintMessageForApplication = tmp4(10571).getMobileFinePrintMessageForApplication;
      tmp4(10571);
      const obj23 = { shouldAppendDisclaimer: false === hasAlreadyLinked };
      mobileFinePrintMessageForApplication = getMobileFinePrintMessageForApplication(getOrFetchApplication, stringResult, obj23);
      result = tmp72(tmp71, obj22);
    }
    items14[3] = result;
    const tmp70Result = closure_15(memo1, obj14);
    const items16 = [tmp.container, ];
    let num3 = 0;
    const tmp4Result16 = tmp4(1381);
    if (!tmp4Result16.isIOS()) {
      num3 = rect.top;
    }
    const obj24 = { style: items16, children: items17 };
    const obj25 = { paddingTop: num3 };
    items16[1] = obj25;
    items17 = [tmp50Result, , , ];
    const obj26 = { style: tmp.header, children: items18 };
    const obj27 = {
      onPress: tmp4(10555).closeSocialLayerStorefrontProductDetailsModal,
      backImage() {
          const obj = { size: "md", style: closeButtonIcon.closeButtonIcon };
          return gesture(XSmallIcon.XSmallIcon, obj);
        },
      accessibilityLabel: intl3.string(tmp4(1113).t.cpT0Cq),
      displayMode: "minimal"
    };
    const HeaderBackButton = tmp4(6892).HeaderBackButton;
    intl3 = tmp4(1113).intl;
    items18 = [closure_14(HeaderBackButton, obj27), ];
    const obj28 = { variant: "heading-lg/semibold", color: "mobile-text-heading-primary", style: tmp.headerTitle, children: name };
    name = undefined;
    const Heading = tmp4(5762).Heading;
    if (getOrFetchApplication != null) {
      name = getOrFetchApplication.name;
    }
    items18[1] = closure_14(Heading, obj28);
    items17[1] = closure_15(memo1, obj26);
    let exclusive = stateFromStores.exclusive;
    const obj29 = { style: tmp.scrollContainer, children: items20 };
    if (exclusive) {
      const obj30 = { style: stateFromStores2.absoluteFill, colors: items19, pointerEvents: "none" };
      items19 = [closure_16, closure_17];
      exclusive = tmp72(tmp2(5789), obj30);
    }
    items20 = [exclusive, ];
    if (isScreenLandscape) {
      const obj32 = { style: tmp.heroColumnLandscape, contentContainerStyle: items21, children: items22 };
      items21 = [tmp.heroColumnContentLandscape, ];
      const obj31 = { style: tmp.columnsLandscape, children: items24 };
      const obj33 = { paddingBottom: rect.bottom + 8 };
      items21[1] = obj33;
      items22 = [tmp56, ];
      const obj34 = { style: tmp.bundleGroupLandscape, children: items23 };
      items23 = [tmp63, tmp67];
      items22[1] = closure_15(memo1, obj34);
      items24 = [closure_15(stateFromStores1, obj32), ];
      const obj35 = { style: tmp.detailsScrollLandscape, contentContainerStyle: items25, children: items27 };
      items25 = [, ];
      ({ scrollContent: arr31[0], detailsContentLandscape: arr31[1] } = tmp);
      const obj36 = { style: tmp.detailsGroupLandscape, children: items26 };
      items26 = [tmp60, ];
      const obj37 = { sku: stateFromStores };
      items26[1] = closure_14(SKUNameAndDescriptionSection, obj37);
      items27 = [closure_15(memo1, obj36), tmp70Result];
      items24[1] = closure_15(stateFromStores1, obj35);
      tmp70Result2 = tmp70(tmp71, obj31);
    } else {
      const obj38 = { contentContainerStyle: tmp.scrollContent, children: items28 };
      items28 = [tmp56, tmp60, , , ];
      const obj39 = { sku: stateFromStores };
      items28[2] = closure_14(SKUNameAndDescriptionSection, obj39);
      items28[3] = tmp63;
      items28[4] = tmp67;
      tmp70Result2 = tmp70(stateFromStores1, obj38);
    }
    items20[1] = tmp70Result2;
    items17[2] = closure_15(memo1, obj29);
    items17[3] = !isScreenLandscape && tmp70Result;
    return closure_15(memo1, obj24);
  }
}
let react = react_mod;
({ ScrollView: hasOwnProperty, StyleSheet: metroRequire, View: metroImportDefault } = react_native);
const SlayerShopPDPCTAType = SocialLayerStorefrontAnalyticsConstants.SlayerShopPDPCTAType;
({ AnalyticEvents: unpackModuleId, PaymentGateways: closure_12, PriceSetAssignmentPurchaseTypes: map1 } = Constants);
({ jsx: closure_14, jsxs: closure_15 } = Fragment);
let module_671 = module_671_mod;
const importDefaultResultResult = module_671(nativeDefault.unsafe_rawColors.BRAND_500);
const alphaResult = importDefaultResultResult.alpha(0.25);
let closure_16 = alphaResult.hex();
module_671 = module_671_mod;
const importDefaultResult1Result = module_671(nativeDefault.unsafe_rawColors.BRAND_500);
const alphaResult1 = importDefaultResult1Result.alpha(0);
let closure_17 = alphaResult1.hex();
let createStyles = createStyles_mod;
let obj = { container: { flex: 1 }, header: obj2, headerTitle: { flexShrink: 1 }, closeButtonIcon: obj3, scrollContent: obj4, scrollContainer: { flex: 1 }, columnsLandscape: obj5, heroColumnLandscape: { flex: 1 }, heroColumnContentLandscape: obj6, bundleGroupLandscape: obj7, detailsScrollLandscape: { flex: 1 }, detailsContentLandscape: { flexGrow: 1, justifyContent: "space-between", paddingBottom: 0 }, detailsGroupLandscape: obj8, section: obj9, bundleThumbnailRow: obj10, thumbnail: size, thumbnailSelected: obj11, thumbnailInner: obj12, thumbnailInnerSelected: obj13, thumbnailImage: { width: "100%", height: "100%" }, labelRow: obj14, labelIcon: size1, priceRow: obj15, footer: obj16, footerButtonRow: obj17, buyButton: { flex: 1 }, availabilityCopy: { textAlign: "center" }, legalCopy: obj18, hero: obj19, heroLandscape: { flex: 1, minHeight: 140, height: "fileFinishedImporting" }, priceSection: obj20, heroImage: { width: "100%", height: "100%" }, exclusiveBadgeContainer: obj21 };
obj2 = { height: NavigatorConstants.NAV_BAR_HEIGHT, flexDirection: "row", alignItems: "center", paddingHorizontal: nativeDefault.space.PX_8, gap: nativeDefault.space.PX_8, borderBottomWidth: 1, borderBottomColor: nativeDefault.colors.BORDER_SUBTLE };
createStyles = createStyles.createStyles;
obj3 = { tintColor: nativeDefault.colors.INTERACTIVE_ICON_DEFAULT };
obj4 = { alignItems: "stretch", gap: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_16 };
obj5 = { flex: 1, flexDirection: "row", gap: nativeDefault.space.PX_16 };
obj6 = { flexGrow: 1, gap: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_16, paddingLeft: nativeDefault.space.PX_16 };
obj7 = { gap: nativeDefault.space.PX_4 };
obj8 = { gap: nativeDefault.space.PX_16 };
obj9 = { width: "100%", paddingHorizontal: nativeDefault.space.PX_16, gap: nativeDefault.space.PX_8 };
obj10 = { flexDirection: "row", gap: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_4 };
size = { width: 64, height: 64, borderRadius: nativeDefault.radii.md, borderWidth: 2, borderColor: "transparent" };
obj11 = { borderColor: nativeDefault.colors.BORDER_STRONG };
obj12 = { flex: 1, borderRadius: nativeDefault.radii.sm, overflow: "hidden" };
obj13 = { margin: 2, borderRadius: nativeDefault.radii.sm };
obj14 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
size1 = { width: nativeDefault.space.PX_16, height: nativeDefault.space.PX_16 };
obj15 = { flexDirection: "row", alignItems: "center", flexWrap: "wrap", gap: nativeDefault.space.PX_8 };
obj16 = { paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_12, gap: nativeDefault.space.PX_8, borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_SUBTLE };
obj17 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj18 = { display: "flex", flexDirection: "column", gap: nativeDefault.space.PX_4 };
obj19 = { marginHorizontal: nativeDefault.space.PX_16, height: carouselMediaItems.MOBILE_HERO_HEIGHT_PX, borderRadius: nativeDefault.radii.md, overflow: "hidden", backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
obj20 = { width: "100%", gap: nativeDefault.space.PX_8 };
obj21 = { paddingHorizontal: nativeDefault.space.PX_16 };
let closure_18 = createStyles(obj);
size = size_mod;
let result = size.fileFinishedImporting("modules/slayer_storefront/native/SocialLayerStorefrontProductDetailsModal.tsx");

export default function WrappedSocialLayerStorefrontProductDetailsModal(arg0) {
  let obj2;
  const obj = { skuIDs: [], activeSubscription: null, children: gesture(SocialLayerStorefrontProductDetailsModal, obj2) };
  obj2 = {};
  const NativePaymentContextProvider = NativePaymentContext.NativePaymentContextProvider;
  const merged = Object.assign(arg0);
  return gesture(NativePaymentContextProvider, obj);
};
