// Module ID: 18559
// Function ID: 18560
// Name: CollectiblesShopSearchResultTile
// Dependencies: [19, 17, 1073, 21, 5398, 575, 9731, 9732, 8535, 9062, 9769, 9733, 7834, 8942, 9734, 5834, 8924, 7031, 9763, 9736, 6884, 1273, 2]

// Module 18559 (CollectiblesShopSearchResultTile)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import CollectiblesShopConstants from "CollectiblesShopConstants" /* 1073 */;
import v1 from "v1" /* 1273 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import reactDefault from "react" /* 6884 */;
import openProductDetailsActionSheet2 from "openProductDetailsActionSheet" /* 8924 */;
import CollectiblesAnalyticsContext from "CollectiblesAnalyticsContext" /* 8942 */;
import CollectiblesShopCardV2 from "CollectiblesShopCardV2" /* 9731 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let position;

const View = react_native.View;
const ShopCtaEnum = CollectiblesShopConstants.ShopCtaEnum;
const jsx = Fragment.jsx;
let closure_7 = createStyles.createStyles((width) => {
  let items;
  let size1;
  const obj = { tile: size, preview: size1 };
  size = { width, height: width, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE, borderRadius: nativeDefault.radii.lg, overflow: "hidden" };
  size1 = { position: "absolute", width: CollectiblesShopCardV2.COLLECTIBLES_SHOP_CARD_WIDTH, height: CollectiblesShopCardV2.COLLECTIBLES_SHOP_CARD_WIDTH, left: (width - CollectiblesShopCardV2.COLLECTIBLES_SHOP_CARD_WIDTH) / 2, top: (width - CollectiblesShopCardV2.COLLECTIBLES_SHOP_CARD_WIDTH) / 2, transform: items };
  items = [{ scale: width / CollectiblesShopCardV2.COLLECTIBLES_SHOP_CARD_WIDTH }];
  ({ scale: width / CollectiblesShopCardV2.COLLECTIBLES_SHOP_CARD_WIDTH });
  return obj;
});
function CollectiblesShopSearchResultTileInner(product) {
  let isPartiallyOwnedBundle;
  let isPurchased;
  product = product.product;
  require = product;
  let analyticsLocations;
  const tmp = closure_7(product.size);
  let obj = require("useDefaultVariantIndex");
  const defaultVariantIndex = obj.useDefaultVariantIndex(product);
  let obj2 = require("CollectiblesProductUtils");
  const selectedProduct = obj2.getSelectedProduct(product, defaultVariantIndex);
  const obj3 = require("useProductPurchaseState");
  const productPurchaseState = obj3.useProductPurchaseState(selectedProduct);
  ({ isPurchased, isPartiallyOwnedBundle } = productPurchaseState);
  const obj4 = require("useProductDisableState");
  const isDisabled = obj4.useProductDisableState(selectedProduct.skuId).isDisabled;
  const obj5 = require("useTrackShopCardImpression");
  const trackShopCardImpression = obj5.useTrackShopCardImpression(product, selectedProduct);
  analyticsLocations = defaultVariantIndex(analyticsLocations[12])().analyticsLocations;
  const obj6 = require("CollectiblesAnalyticsContext");
  const collectiblesAnalyticsContext = obj6.useCollectiblesAnalyticsContext();
  const obj7 = require("useTrackShopCardClick");
  const trackShopCardClick = obj7.useTrackShopCardClick({ product, analyticsLocations });
  const items = [trackShopCardClick, product, defaultVariantIndex, analyticsLocations, collectiblesAnalyticsContext];
  const callback = collectiblesAnalyticsContext.useCallback(() => {
    let tmp4;
    trackShopCardClick(ShopCtaEnum.OPEN_DETAILS);
    const obj = ActionSheetActionCreatorsDefault;
    obj.hideActionSheet();
    const obj2 = { product: require, initialVariantIndex: defaultVariantIndex, analyticsLocations, shopAnalyticsContext: tmp4 };
    const openProductDetailsActionSheet = openProductDetailsActionSheet2.openProductDetailsActionSheet;
    openProductDetailsActionSheet2;
    const result = openProductDetailsActionSheet(obj2);
    tmp4 = collectiblesAnalyticsContext;
  }, items);
  const PressableOpacity = require("Pressables").PressableOpacity;
  const obj9 = require("getProductName");
  defaultVariantIndex(analyticsLocations[19]);
  if (!isPurchased) {
    isPurchased = isPartiallyOwnedBundle;
  }
  return <PressableOpacity ref={trackShopCardImpression} style={tmp.tile} onPress={callback} activeOpacity={0.8} accessibilityRole="button" accessibilityLabel={obj9.getProductNameAndTypeLabel(selectedProduct)}>{null}</PressableOpacity>;
}
const memoResult = react.memo((position) => {
  let product;
  position = position.position;
  ({ product, size } = position);
  const tmp = reactDefault;
  const tmpResult = tmp(v1.v4);
  let closure_1 = tmpResult;
  const items = [tmpResult, position];
  const memo = react.useMemo(() => ({ cardId, tilePosition: position }), items);
  const CollectiblesAnalyticsProvider = CollectiblesAnalyticsContext.CollectiblesAnalyticsProvider;
  return <CollectiblesAnalyticsProvider newValue={memo}>{null}</CollectiblesAnalyticsProvider>;
});
let size = size_mod;
let result = size.fileFinishedImporting("modules/collectibles/native/CollectiblesShopSearchResultTile.tsx");

export default memoResult;
