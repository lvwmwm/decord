// Module ID: 18209
// Function ID: 18210
// Name: CollectiblesShopSearchResults
// Dependencies: [32, 19, 17, 21, 575, 12, 18205, 5310, 18210, 9653, 1635, 18207, 18211, 7697, 1114, 2]
// Exports: default

// Module 18209 (CollectiblesShopSearchResults)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import SkeletonCardDefault from "SkeletonCard" /* 9653 */;
import useCollectiblesShopSearchRequests from "useCollectiblesShopSearchRequests" /* 18205 */;
import CollectiblesShopSearchResultTileDefault from "CollectiblesShopSearchResultTile" /* 18210 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import module_12_mod from "module_12" /* 12 */;
import createStyles from "createStyles" /* 5310 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

function getRowKey(arr) {
  const mapped = arr.map((skuId) => skuId.skuId);
  return mapped.join(",");
}
function getSkeletonRowKey(join) {
  return join.join(",");
}
const View = react_native.View;
const jsx = Fragment.jsx;
const PX_12 = nativeDefault.space.PX_12;
const PX_24 = nativeDefault.space.PX_24;
let module_12 = module_12_mod;
const chunk = module_12.chunk;
module_12 = module_12_mod;
const data = chunk(module_12.range(useCollectiblesShopSearchRequests.COLLECTIBLES_SHOP_SEARCH_PAGE_SIZE), 3);
let closure_10 = createStyles.createStyles((paddingBottom) => {
  let obj3;
  const obj = { container: { flex: 1 }, gridContent: { paddingTop: nativeDefault.space.PX_16, paddingHorizontal: PX_24, paddingBottom }, row: obj3, skeletonTile: { borderRadius: nativeDefault.radii.lg } };
  obj3 = { flexDirection: "row", gap: PX_12, marginBottom: PX_12 };
  ({ paddingTop: nativeDefault.space.PX_16, paddingHorizontal: PX_24, paddingBottom });
  ({ borderRadius: nativeDefault.radii.lg });
  return obj;
});
function ResultRow(arg0) {
  let products;
  let require;
  ({ products, rowIndex: require, tileSize: importDefault } = arg0);
  return <View style={closure_10(0).row}>{products.map((product, index) => jsx(CollectiblesShopSearchResultTileDefault, { product, size: importDefault, position: 3 * _require + index }, product.skuId))}</View>;
}
function SkeletonRow(arg0) {
  let require;
  let slots;
  ({ slots, tileSize: require } = arg0);
  const tmp = closure_10(0);
  const skeletonTile = tmp;
  return <View style={tmp.row}>{slots.map((item) => jsx(SkeletonCardDefault, { width: height, height, style: skeletonTile.skeletonTile }, item))}</View>;
}
const result = size.fileFinishedImporting("modules/collectibles/native/CollectiblesShopSearchResults.tsx");

export default function _default() {
  let closure_0;
  let intl;
  let intl2;
  let products;
  let rounded;
  const tmp2 = closure_10(rounded(products[10])().bottom + rounded(products[4]).space.PX_16);
  let obj = react;
  const tmp3 = _slicedToArray(react.useState(0), 2);
  _require = tmp3[1];
  rounded = Math.floor((tmp3[0] - 2 * PX_24 - 2 * PX_12) / 3);
  const obj2 = require("usePageState");
  const pageState = obj2.usePageState((skus) => skus.skus);
  const obj3 = require("usePageState");
  const pageState1 = obj3.usePageState((resultsRequestId) => null != resultsRequestId.resultsRequestId && resultsRequestId.resultsRequestId === resultsRequestId.latestRequestId);
  const obj4 = require("usePageState");
  const pageState2 = obj4.usePageState((isFetchingResults) => isFetchingResults.isFetchingResults);
  const obj5 = require("useCollectiblesShopSearchProducts");
  const collectiblesShopSearchProducts = obj5.useCollectiblesShopSearchProducts(pageState);
  products = collectiblesShopSearchProducts.products;
  let tmp10 = !pageState1;
  const isLoadingProducts = collectiblesShopSearchProducts.isLoadingProducts;
  if (pageState1) {
    tmp10 = pageState2;
  }
  if (!tmp10) {
    tmp10 = isLoadingProducts;
  }
  if (!tmp10) {
    tmp10 = 0 === products.length;
  }
  const items = [products];
  const memo = obj.useMemo(() => {
    const obj = module_12;
    return obj.chunk(products, 3);
  }, items);
  const items1 = [rounded];
  const callback = obj.useCallback((nativeEvent) => {
    closure_0(nativeEvent.nativeEvent.layout.width);
  }, []);
  [][0] = rounded;
  const callback1 = obj.useCallback((products) => <ResultRow products={arg0.item} rowIndex={arg0.index} tileSize={rounded} />, items1);
  let tmp15Result = null;
  if (rounded > 0) {
    let obj8;
    const FlashList = tmp5(tmp[13]).FlashList;
    if (tmp10) {
      const obj7 = { accessibilityLabel: intl2.string(require("intl").t.ZTNur7), data, keyExtractor: getSkeletonRowKey, renderItem: tmp14, contentContainerStyle: tmp2.gridContent, scrollEnabled: false };
      intl2 = tmp5(tmp[14]).intl;
      obj8 = obj7;
    } else {
      obj8 = { accessibilityRole: "list", accessibilityLabel: intl.string(require("intl").t.arz34K), data: memo, keyExtractor: getRowKey, renderItem: callback1, contentContainerStyle: tmp2.gridContent, showsVerticalScrollIndicator: false };
      intl = tmp5(tmp[14]).intl;
    }
    tmp15Result = tmp15(FlashList, obj8);
  }
  return <tmp16 style={tmp2.container} onLayout={callback}>{tmp15Result}</tmp16>;
};
