// Module ID: 17034
// Function ID: 17035
// Name: QuestHomeOrbShopRewardCardAssetTile
// Dependencies: [32, 19, 17, 1073, 21, 9459, 575, 5186, 8651, 2117, 8751, 5904, 9465, 1074, 9466, 8763, 8753, 8775, 8791, 9460, 8293, 5183, 5699, 2]

// Module 17034 (QuestHomeOrbShopRewardCardAssetTile)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import CollectiblesShopConstants from "CollectiblesShopConstants" /* 1073 */;
import CollectiblesItemType from "CollectiblesItemType" /* 2117 */;
import ColorUtils from "ColorUtils" /* 5183 */;
import useToken from "useToken" /* 5699 */;
import FastImageDefault from "FastImage" /* 5904 */;
import CollectiblesProductUtils from "CollectiblesProductUtils" /* 8293 */;
import useShopProductItems from "useShopProductItems" /* 8651 */;
import BundleSampleV2Default from "BundleSampleV2" /* 8751 */;
import AvatarDecorationSampleV2Default from "AvatarDecorationSampleV2" /* 8763 */;
import ProfileFrameSamplePreviewDefault from "ProfileFrameSamplePreview" /* 8775 */;
import NameplateCardPreviewDefault from "NameplateCardPreview" /* 8791 */;
import CollectiblesShopCardV2 from "CollectiblesShopCardV2" /* 9459 */;
import useDefaultVariantIndex from "useDefaultVariantIndex" /* 9460 */;
import _modDef9465 from "module_9465" /* 9465 */;
import FractionalNitroCoinIllustration2 from "FractionalNitroCoinIllustration" /* 9466 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import createStyles_mod from "createStyles" /* 5186 */;
import size_mod from "module_2" /* 2 */;

let StyleSheet;
let hasOwnProperty;
let obj2;
let size;
let size1;
function ProductPreviewInner(cardHeight) {
  let cardWidth;
  let firstAvatarDecoration;
  let firstNameplate;
  let firstProfileEffect;
  let product;
  ({ product, cardWidth } = cardHeight);
  cardHeight = cardHeight.cardHeight;
  const tmp = closure_10();
  const obj = useShopProductItems;
  const shopProductItems = obj.useShopProductItems(product);
  const items = [cardHeight, cardWidth];
  ({ firstProfileEffect, firstAvatarDecoration, firstNameplate } = shopProductItems);
  const memo = react.useMemo(() => {
    size = { width: cardWidth, height: cardHeight };
    return size;
  }, items);
  if (product.type === CollectiblesItemType.CollectiblesItemType.BUNDLE) {
    return jsx(BundleSampleV2Default, { deco: firstAvatarDecoration, pfx: firstProfileEffect, nameplate: firstNameplate, size: "small", previewAssets: product.previewAssets, disableStaticBackground: true, targetSize: memo });
  } else if (product.skuId === EXTERNAL_PRODUCT_SKU_IDS.ORB_PROFILE_BADGE) {
    const obj4 = { uri: _modDef9465 };
    FastImageDefault;
    return <tmp26 source={obj4} style={tmp.externalProductImage} />;
  } else {
    const ALL = tmp2(1074).FractionalPremiumSKUsSets.ALL;
    if (ALL.has(product.skuId)) {
      const FractionalNitroCoinIllustration = tmp2(9466).FractionalNitroCoinIllustration;
      return <FractionalNitroCoinIllustration skuId={product.skuId} width={FractionalNitroCoinIllustration2.FRACTIONAL_NITRO_COIN_SIZE.CARD} height={FractionalNitroCoinIllustration2.FRACTIONAL_NITRO_COIN_SIZE.CARD} />;
    } else {
      const first = _slicedToArray(product.items, 1)[0];
      let type;
      if (first != null) {
        type = first.type;
      }
      if (CollectiblesItemType.CollectiblesItemType.AVATAR_DECORATION === type) {
        return jsx(AvatarDecorationSampleV2Default, { item: first, size: 100 });
      } else if (CollectiblesItemType.CollectiblesItemType.PROFILE_EFFECT === type) {
        return <hasOwnProperty style={tmp.profileEffectContainer}>{null}</hasOwnProperty>;
      } else if (CollectiblesItemType.CollectiblesItemType.PROFILE_FRAME === type) {
        ({ profileFrame: first, previewWidth: CollectiblesShopCardV2.COLLECTIBLES_SHOP_CARD_WIDTH - PX_32, previewHeight: metroImportAll, profileBackgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW });
        ProfileFrameSamplePreviewDefault;
        return <hasOwnProperty style={tmp.profileFrameContainer}>{null}</hasOwnProperty>;
      } else if (CollectiblesItemType.CollectiblesItemType.NAMEPLATE === type) {
        return jsx(NameplateCardPreviewDefault, { item: first });
      } else {
        return null;
      }
    }
  }
}
({ View: hasOwnProperty, StyleSheet } = react_native);
const EXTERNAL_PRODUCT_SKU_IDS = CollectiblesShopConstants.EXTERNAL_PRODUCT_SKU_IDS;
const jsx = Fragment.jsx;
const diff = CollectiblesShopCardV2.COLLECTIBLES_SHOP_CARD_HEIGHT - 2 * nativeDefault.space.PX_16;
const metroImportAll = diff;
const PX_32 = nativeDefault.space.PX_32;
let createStyles = createStyles_mod;
let obj = { assetContainer: size, overlayContainer: obj2, profileEffectContainer: size1, profileFrameContainer: { width: "100%", height: diff, alignItems: "center" }, externalProductImage: { width: 80, height: 80, resizeMode: "contain" } };
size = { display: "flex", justifyContent: "center", alignItems: "center", overflow: "hidden", height: "100%", width: "100%", borderRadius: nativeDefault.radii.sm };
createStyles = createStyles.createStyles;
obj2 = { justifyContent: "center", alignItems: "center", width: "100%", height: "100%" };
const merged = Object.assign(StyleSheet.absoluteFillObject);
size1 = { width: "100%", height: "100%", backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
let closure_10 = createStyles(obj);
const memoResult = react.memo(function QuestHomeOrbShopRewardCardAssetTile(product) {
  let cardHeight;
  let cardWidth;
  product = product.product;
  ({ cardWidth, cardHeight } = product);
  const tmp = closure_10();
  const obj = useDefaultVariantIndex;
  const defaultVariantIndex = obj.useDefaultVariantIndex(product);
  const obj2 = CollectiblesProductUtils;
  const selectedProduct = obj2.getSelectedProduct(product, defaultVariantIndex);
  const obj3 = CollectiblesProductUtils;
  const productType = obj3.getProductType(selectedProduct);
  const hexToRgbaString = ColorUtils.hexToRgbaString;
  ColorUtils;
  const hexWithOpacity = ColorUtils.hexWithOpacity;
  ColorUtils;
  const obj4 = useToken;
  const hexToRgbaStringResult = hexToRgbaString(hexWithOpacity(obj4.useToken(nativeDefault.colors.BACKGROUND_BASE_LOW), 1));
  if (productType !== CollectiblesItemType.CollectiblesItemType.PROFILE_EFFECT) {
    let str;
    if (productType !== CollectiblesItemType.CollectiblesItemType.PROFILE_FRAME) {
      str = "75%";
    }
    const items = [tmp.assetContainer, ];
    const obj6 = { backgroundColor: hexToRgbaStringResult };
    items[1] = obj6;
    const items1 = [tmp.overlayContainer, ];
    const obj8 = { height: str };
    items1[1] = obj8;
    return <hasOwnProperty style={items} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>{null}</hasOwnProperty>;
  }
  str = "100%";
});
size = size_mod;
const result = size.fileFinishedImporting("modules/quests/native/QuestHomeOrbShopRewardCardAssetTile.tsx");

export default memoResult;
