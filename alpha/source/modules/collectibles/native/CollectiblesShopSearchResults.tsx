// Module ID: 18543
// Function ID: 18544
// Name: CollectiblesShopSearchResults
// Dependencies: [32, 19, 17, 21, 575, 12, 18541, 5396, 1637, 6119, 5923, 5937, 1114, 6865, 18544, 9767, 18537, 18545, 18547, 18548, 7790, 2]
// Exports: default

// Module 18543 (CollectiblesShopSearchResults)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl7 from "intl" /* 1114 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1637 */;
import Text_Text from "Text/Text" /* 5923 */;
import components_Button_Button from "components/Button/Button" /* 5937 */;
import FastImageDefault from "FastImage" /* 6119 */;
import ActivityIndicator_ActivityIndicator from "ActivityIndicator/ActivityIndicator" /* 6865 */;
import SkeletonCardDefault from "SkeletonCard" /* 9767 */;
import useCollectiblesShopSearchRequests from "useCollectiblesShopSearchRequests" /* 18541 */;
import CollectiblesShopSearchResultTileDefault from "CollectiblesShopSearchResultTile" /* 18544 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import module_12_mod from "module_12" /* 12 */;
import createStyles from "createStyles" /* 5396 */;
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
let react = react_mod;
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
  const obj = { container: { flex: 1 }, gridContent: { paddingTop: nativeDefault.space.PX_16, paddingHorizontal: PX_24, paddingBottom }, row: obj3, skeletonTile: { borderRadius: nativeDefault.radii.lg }, footer: { alignItems: "center", paddingVertical: nativeDefault.space.PX_16 }, status: { flex: 1, alignItems: "center", gap: nativeDefault.space.PX_8, paddingTop: nativeDefault.space.PX_48, paddingHorizontal: PX_24, paddingBottom }, statusImage: size, statusText: { textAlign: "center" } };
  obj3 = { flexDirection: "row", gap: PX_12, marginBottom: PX_12 };
  ({ paddingTop: nativeDefault.space.PX_16, paddingHorizontal: PX_24, paddingBottom });
  ({ borderRadius: nativeDefault.radii.lg });
  ({ alignItems: "center", paddingVertical: nativeDefault.space.PX_16 });
  ({ flex: 1, alignItems: "center", gap: nativeDefault.space.PX_8, paddingTop: nativeDefault.space.PX_48, paddingHorizontal: PX_24, paddingBottom });
  size = { width: 160, height: 160, marginBottom: nativeDefault.space.PX_8 };
  return obj;
});
function StatusMessage(onRetry) {
  let description;
  let imageUrl;
  let intl;
  let items;
  let title;
  onRetry = onRetry.onRetry;
  ({ imageUrl, title, description } = onRetry);
  const tmp2 = closure_11(useSafeAreaInsetsDefault().bottom);
  const obj = { style: tmp2.status, children: items };
  items = [, , , ];
  const obj2 = { source: { uri: imageUrl }, style: tmp2.statusImage, resizeMode: "contain", accessible: false };
  items[0] = metroRequire(FastImageDefault, obj2);
  const obj3 = { variant: "heading-lg/semibold", color: "text-strong", style: tmp2.statusText, children: title };
  items[1] = metroRequire(Text_Text.Heading, obj3);
  const obj4 = { variant: "body-md/medium", color: "text-muted", style: tmp2.statusText, children: description };
  items[2] = metroRequire(Text_Text.Text, obj4);
  let tmp5Result = null;
  const tmp3 = metroImportDefault;
  const tmp4 = View;
  const tmp5 = metroRequire;
  if (null != onRetry) {
    const obj5 = { variant: "secondary", size: "sm", text: intl.string(intl7.t["7NqTJn"]), onPress: onRetry };
    const Button = tmp6(5937).Button;
    intl = tmp6(1114).intl;
    tmp5Result = tmp5(Button, obj5);
  }
  items[3] = tmp5Result;
  return tmp3(tmp4, obj);
}
function ResultsFooter(arg0) {
  let ActivityIndicator;
  let Button;
  let hasLoadMoreError;
  let intl;
  let intl2;
  let isLoadingMore;
  let obj3;
  let obj4;
  let onRetry;
  let tmp2;
  ({ isLoadingMore, hasLoadMoreError, onRetry } = arg0);
  const tmp = closure_11(0);
  if (hasLoadMoreError) {
    const obj2 = { style: tmp.footer, children: metroRequire(Button, obj3) };
    obj3 = { variant: "secondary", size: "sm", text: intl2.string(intl7.t["7NqTJn"]), onPress: onRetry };
    Button = components_Button_Button.Button;
    intl2 = intl7.intl;
    tmp2 = metroRequire(View, obj2);
  } else {
    tmp2 = null;
    if (isLoadingMore) {
      const obj = { style: tmp.footer, children: metroRequire(ActivityIndicator, obj4) };
      obj4 = { accessibilityLabel: intl.string(intl7.t.ZTNur7) };
      ActivityIndicator = ActivityIndicator_ActivityIndicator.ActivityIndicator;
      intl = intl7.intl;
      tmp2 = metroRequire(View, obj);
    }
  }
  return tmp2;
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
  let closure_4;
  let hasLoadMoreError;
  let hasMorePages;
  let hasReachedHiddenPageLimit;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let isLoadingMore;
  let loadHiddenPage;
  let loadMore;
  let obj15;
  let products;
  let retryLoadMore;
  let rounded;
  let skus;
  let tmp24Result;
  let tmp28;
  let tmp33;
  let tmp = loadHiddenPage;
  const tmp2 = closure_11(rounded(loadHiddenPage[8])().bottom + rounded(loadHiddenPage[4]).space.PX_16);
  let obj = react;
  const tmp3 = products(react.useState(0), 2);
  _require = tmp3[1];
  rounded = Math.floor((tmp3[0] - 2 * PX_24 - 2 * PX_12) / 3);
  const obj2 = require("usePageState");
  const pageState = obj2.usePageState((skus) => skus.skus);
  const obj3 = require("usePageState");
  const pageState1 = obj3.usePageState((hasMorePages) => hasMorePages.hasMorePages);
  const obj4 = require("usePageState");
  const pageState2 = obj4.usePageState((resultsRequestId) => null != resultsRequestId.resultsRequestId && resultsRequestId.resultsRequestId === resultsRequestId.latestRequestId);
  const obj5 = require("usePageState");
  const pageState3 = obj5.usePageState((isFetchingResults) => isFetchingResults.isFetchingResults);
  const obj6 = require("usePageState");
  const pageState4 = obj6.usePageState((searchErrorReason) => null != searchErrorReason.searchErrorReason);
  const obj7 = require("useCollectiblesShopSearchPaging");
  const collectiblesShopSearchPaging = obj7.useCollectiblesShopSearchPaging({ firstPageSkus: pageState, firstPageHasMore: pageState1 });
  ({ skus, hasMorePages, isLoadingMore, hasLoadMoreError, loadHiddenPage } = collectiblesShopSearchPaging);
  ({ retryLoadMore, hasReachedHiddenPageLimit, loadMore } = collectiblesShopSearchPaging);
  const obj8 = require("useCollectiblesShopSearchProducts");
  const collectiblesShopSearchProducts = obj8.useCollectiblesShopSearchProducts(skus);
  products = collectiblesShopSearchProducts.products;
  const isLoadingProducts = collectiblesShopSearchProducts.isLoadingProducts;
  let tmp12 = isLoadingProducts && skus.length <= pageState.length;
  const tmp13 = pageState2 && !pageState4 && !isLoadingProducts && 0 === products.length && hasMorePages;
  react = tmp13;
  let tmp14 = 0 === products.length && hasMorePages && !isLoadingMore && !isLoadingProducts;
  if (tmp14) {
    tmp14 = hasLoadMoreError || hasReachedHiddenPageLimit;
  }
  let tmp16 = 0 === products.length && !tmp14;
  if (tmp16) {
    if (!hasMorePages) {
      hasMorePages = isLoadingMore;
    }
    if (!hasMorePages) {
      hasMorePages = isLoadingProducts;
    }
    tmp16 = hasMorePages;
  }
  const obj9 = { hasResponse: pageState2, isFetchingResults: pageState3, hasError: pageState4, productCount: products.length, isLoadingProducts: tmp12 };
  const getCollectiblesShopSearchResultsStatus = require("CollectiblesShopSearchResultsStatus").getCollectiblesShopSearchResultsStatus;
  if (!tmp12) {
    tmp12 = tmp16;
  }
  const collectiblesShopSearchResultsStatus = getCollectiblesShopSearchResultsStatus(obj9);
  const items = [loadHiddenPage, tmp13];
  const effect = obj.useEffect(() => {
    const tmp = closure_4;
    if (tmp) {
      loadHiddenPage();
    }
  }, items);
  const items1 = [products];
  const memo = obj.useMemo(() => {
    const obj = module_12;
    return obj.chunk(products, 3);
  }, items1);
  const items2 = [rounded];
  const callback = obj.useCallback((nativeEvent) => {
    closure_0(nativeEvent.nativeEvent.layout.width);
  }, []);
  [][0] = rounded;
  const callback1 = obj.useCallback((products) => {
    const obj = { products: products.item, rowIndex: products.index, tileSize: rounded };
    return metroRequire(ResultRow, obj);
  }, items2);
  const obj10 = { style: tmp2.container, onLayout: callback, children: tmp24Result };
  tmp24Result = null;
  const tmp25 = View;
  if (rounded > 0) {
    if (require("CollectiblesShopSearchResultsStatus").CollectiblesShopSearchResultsStatus.LOADING === collectiblesShopSearchResultsStatus) {
      const obj11 = { accessibilityLabel: intl5.string(require("intl").t.ZTNur7), data, keyExtractor: getSkeletonRowKey, renderItem: tmp23, contentContainerStyle: tmp2.gridContent, scrollEnabled: false };
      const FlashList = tmp5(tmp[20]).FlashList;
      intl5 = tmp5(tmp[12]).intl;
      tmp24Result = tmp24(FlashList, obj11);
    } else if (require("CollectiblesShopSearchResultsStatus").CollectiblesShopSearchResultsStatus.ERROR === collectiblesShopSearchResultsStatus) {
      const obj12 = { imageUrl: "https://cdn.discordapp.com/assets/content/ca0857da281051f734229e1994112aaa95b21d6f7fce7a1e509357d94c58a949.png", title: intl3.string(require("intl").t["p8+qtU"]), description: intl4.string(require("intl").t.UEiyvs) };
      intl3 = tmp5(tmp[12]).intl;
      intl4 = tmp5(tmp[12]).intl;
      tmp24Result = tmp24(StatusMessage, obj12);
    } else if (require("CollectiblesShopSearchResultsStatus").CollectiblesShopSearchResultsStatus.NO_RESULTS === collectiblesShopSearchResultsStatus) {
      const obj13 = { imageUrl: "https://cdn.discordapp.com/assets/content/a72233587aaf964fc327663677974641a235719ad6445da58f931094cb799f66.png", title: intl.string(require("intl").t.oezC3x), description: intl2.string(require("intl").t["Tc/Ndl"]), onRetry: tmp28 };
      intl = tmp5(tmp[12]).intl;
      intl2 = tmp5(tmp[12]).intl;
      tmp28 = undefined;
      const tmp27 = StatusMessage;
      if (tmp14) {
        tmp28 = retryLoadMore;
      }
      tmp24Result = tmp24(tmp27, obj13);
    } else if (require("CollectiblesShopSearchResultsStatus").CollectiblesShopSearchResultsStatus.RESULTS === collectiblesShopSearchResultsStatus) {
      const obj14 = { accessibilityRole: "list", accessibilityLabel: intl6.string(require("intl").t.arz34K), data: memo, keyExtractor: getRowKey, renderItem: callback1, contentContainerStyle: tmp2.gridContent, keyboardDismissMode: "on-drag", keyboardShouldPersistTaps: "handled", showsVerticalScrollIndicator: false, onEndReached: loadMore, onEndReachedThreshold: 0.5, ListFooterComponent: closure_6(tmp33, obj15) };
      const FlashList2 = tmp5(tmp[20]).FlashList;
      intl6 = tmp5(tmp[12]).intl;
      tmp33 = ResultsFooter;
      if (!isLoadingMore) {
        isLoadingMore = isLoadingProducts;
      }
      obj15 = { isLoadingMore, hasLoadMoreError, onRetry: retryLoadMore };
      tmp24Result = tmp24(FlashList2, obj14);
    }
  }
  return closure_6(tmp25, obj10);
};
