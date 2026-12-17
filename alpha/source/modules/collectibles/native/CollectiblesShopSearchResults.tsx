// Module ID: 18251
// Function ID: 18252
// Name: CollectiblesShopSearchResults
// Dependencies: [32, 19, 17, 21, 575, 12, 18249, 5315, 1636, 6042, 5846, 18252, 9665, 18245, 18253, 18254, 7712, 1114, 2]
// Exports: default

// Module 18251 (CollectiblesShopSearchResults)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1636 */;
import Text_Text from "Text/Text" /* 5846 */;
import FastImageDefault from "FastImage" /* 6042 */;
import SkeletonCardDefault from "SkeletonCard" /* 9665 */;
import useCollectiblesShopSearchRequests from "useCollectiblesShopSearchRequests" /* 18249 */;
import CollectiblesShopSearchResultTileDefault from "CollectiblesShopSearchResultTile" /* 18252 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import module_12_mod from "module_12" /* 12 */;
import createStyles from "createStyles" /* 5315 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let metroImportDefault;
let metroRequire;
function getRowKey(arr) {
  const mapped = arr.map((skuId) => skuId.skuId);
  return mapped.join(",");
}
function getSkeletonRowKey(join) {
  return join.join(",");
}
const View = react_native.View;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
const PX_12 = nativeDefault.space.PX_12;
const PX_24 = nativeDefault.space.PX_24;
let module_12 = module_12_mod;
const chunk = module_12.chunk;
module_12 = module_12_mod;
const data = chunk(module_12.range(useCollectiblesShopSearchRequests.COLLECTIBLES_SHOP_SEARCH_PAGE_SIZE), 3);
let closure_11 = createStyles.createStyles((paddingBottom) => {
  let obj3;
  const obj = { container: { flex: 1 }, gridContent: { paddingTop: nativeDefault.space.PX_16, paddingHorizontal: PX_24, paddingBottom }, row: obj3, skeletonTile: { borderRadius: nativeDefault.radii.lg }, status: { flex: 1, alignItems: "center", gap: nativeDefault.space.PX_8, paddingTop: nativeDefault.space.PX_48, paddingHorizontal: PX_24, paddingBottom }, statusImage: size, statusText: { textAlign: "center" } };
  obj3 = { flexDirection: "row", gap: PX_12, marginBottom: PX_12 };
  ({ paddingTop: nativeDefault.space.PX_16, paddingHorizontal: PX_24, paddingBottom });
  ({ borderRadius: nativeDefault.radii.lg });
  ({ flex: 1, alignItems: "center", gap: nativeDefault.space.PX_8, paddingTop: nativeDefault.space.PX_48, paddingHorizontal: PX_24, paddingBottom });
  size = { width: 160, height: 160, marginBottom: nativeDefault.space.PX_8 };
  return obj;
});
function StatusMessage(arg0) {
  let description;
  let imageUrl;
  let items;
  let title;
  ({ imageUrl, title, description } = arg0);
  const tmp = closure_11(useSafeAreaInsetsDefault().bottom);
  const obj = { style: tmp.status, children: items };
  items = [, , ];
  const obj2 = { source: { uri: imageUrl }, style: tmp.statusImage, resizeMode: "contain", accessible: false };
  items[0] = metroRequire(FastImageDefault, obj2);
  const obj3 = { variant: "heading-lg/semibold", color: "text-strong", style: tmp.statusText, children: title };
  items[1] = metroRequire(Text_Text.Heading, obj3);
  const obj4 = { variant: "body-md/medium", color: "text-muted", style: tmp.statusText, children: description };
  items[2] = metroRequire(Text_Text.Text, obj4);
  return metroImportDefault(View, obj);
}
function ResultRow(arg0) {
  let products;
  let require;
  ({ products, rowIndex: require, tileSize: importDefault } = arg0);
  let obj = {
    style: closure_11(0).row,
    children: products.map((product, index) => {
      const obj = { product, size: importDefault, position: 3 * _require + index };
      return metroRequire(CollectiblesShopSearchResultTileDefault, obj, product.skuId);
    })
  };
  return closure_6(View, obj);
}
function SkeletonRow(arg0) {
  let require;
  let slots;
  ({ slots, tileSize: require } = arg0);
  const tmp = closure_11(0);
  const skeletonTile = tmp;
  const obj = {
    style: tmp.row,
    children: slots.map((item) => {
      size = { width: height, height, style: skeletonTile.skeletonTile };
      return metroRequire(SkeletonCardDefault, size, item);
    })
  };
  return closure_6(View, obj);
}
let size = size_mod;
const result = size.fileFinishedImporting("modules/collectibles/native/CollectiblesShopSearchResults.tsx");

export default function _default() {
  let closure_0;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let products;
  let rounded;
  let tmp16Result;
  const tmp2 = closure_11(rounded(products[8])().bottom + rounded(products[4]).space.PX_16);
  const tmp3 = _slicedToArray(react.useState(0), 2);
  _require = tmp3[1];
  rounded = Math.floor((tmp3[0] - 2 * PX_24 - 2 * PX_12) / 3);
  let obj = require("usePageState");
  const pageState = obj.usePageState((skus) => skus.skus);
  const obj2 = require("usePageState");
  const pageState1 = obj2.usePageState((resultsRequestId) => null != resultsRequestId.resultsRequestId && resultsRequestId.resultsRequestId === resultsRequestId.latestRequestId);
  const obj3 = require("usePageState");
  const pageState2 = obj3.usePageState((isFetchingResults) => isFetchingResults.isFetchingResults);
  const obj4 = require("usePageState");
  const pageState3 = obj4.usePageState((searchErrorReason) => null != searchErrorReason.searchErrorReason);
  const obj5 = require("useCollectiblesShopSearchProducts");
  const collectiblesShopSearchProducts = obj5.useCollectiblesShopSearchProducts(pageState);
  products = collectiblesShopSearchProducts.products;
  const isLoadingProducts = collectiblesShopSearchProducts.isLoadingProducts;
  const obj6 = require("CollectiblesShopSearchResultsStatus");
  const obj7 = { hasResponse: pageState1, isFetchingResults: pageState2, hasError: pageState3, productCount: products.length, isLoadingProducts };
  const collectiblesShopSearchResultsStatus = obj6.getCollectiblesShopSearchResultsStatus(obj7);
  const items = [products];
  const memo = react.useMemo(() => {
    const obj = module_12;
    return obj.chunk(products, 3);
  }, items);
  const items1 = [rounded];
  const callback = react.useCallback((nativeEvent) => {
    closure_0(nativeEvent.nativeEvent.layout.width);
  }, []);
  [][0] = rounded;
  const callback1 = react.useCallback((products) => {
    const obj = { products: products.item, rowIndex: products.index, tileSize: rounded };
    return metroRequire(ResultRow, obj);
  }, items1);
  const obj8 = { style: tmp2.container, onLayout: callback, children: tmp16Result };
  tmp16Result = null;
  const tmp17 = View;
  if (rounded > 0) {
    if (require("CollectiblesShopSearchResultsStatus").CollectiblesShopSearchResultsStatus.LOADING === collectiblesShopSearchResultsStatus) {
      const obj9 = { accessibilityLabel: intl5.string(require("intl").t.ZTNur7), data, keyExtractor: getSkeletonRowKey, renderItem: tmp15, contentContainerStyle: tmp2.gridContent, scrollEnabled: false };
      const FlashList = tmp5(tmp[16]).FlashList;
      intl5 = tmp5(tmp[17]).intl;
      tmp16Result = tmp16(FlashList, obj9);
    } else if (require("CollectiblesShopSearchResultsStatus").CollectiblesShopSearchResultsStatus.ERROR === collectiblesShopSearchResultsStatus) {
      const obj10 = { imageUrl: "https://cdn.discordapp.com/assets/content/ca0857da281051f734229e1994112aaa95b21d6f7fce7a1e509357d94c58a949.png", title: intl3.string(require("intl").t["p8+qtU"]), description: intl4.string(require("intl").t.UEiyvs) };
      intl3 = tmp5(tmp[17]).intl;
      intl4 = tmp5(tmp[17]).intl;
      tmp16Result = tmp16(StatusMessage, obj10);
    } else if (require("CollectiblesShopSearchResultsStatus").CollectiblesShopSearchResultsStatus.NO_RESULTS === collectiblesShopSearchResultsStatus) {
      const obj11 = { imageUrl: "https://cdn.discordapp.com/assets/content/a72233587aaf964fc327663677974641a235719ad6445da58f931094cb799f66.png", title: intl.string(require("intl").t.oezC3x), description: intl2.string(require("intl").t["Tc/Ndl"]) };
      intl = tmp5(tmp[17]).intl;
      intl2 = tmp5(tmp[17]).intl;
      tmp16Result = tmp16(StatusMessage, obj11);
    } else if (require("CollectiblesShopSearchResultsStatus").CollectiblesShopSearchResultsStatus.RESULTS === collectiblesShopSearchResultsStatus) {
      const obj12 = { accessibilityRole: "list", accessibilityLabel: intl6.string(require("intl").t.arz34K), data: memo, keyExtractor: getRowKey, renderItem: callback1, contentContainerStyle: tmp2.gridContent, keyboardDismissMode: "on-drag", keyboardShouldPersistTaps: "handled", showsVerticalScrollIndicator: false };
      const FlashList2 = tmp5(tmp[16]).FlashList;
      intl6 = tmp5(tmp[17]).intl;
      tmp16Result = tmp16(FlashList2, obj12);
    }
  }
  return closure_6(tmp17, obj8);
};
