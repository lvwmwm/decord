// Module ID: 13894
// Function ID: 13895
// Name: useFetchCollectiblesProducts
// Dependencies: [32, 19, 6576, 8284, 1071, 563, 2117, 8283, 2]
// Exports: useFetchCollectiblesProducts

// Module 13894 (useFetchCollectiblesProducts)
import react from "react" /* 19 */;
import Constants from "Constants" /* 1071 */;
import CollectiblesItemType from "CollectiblesItemType" /* 2117 */;
import CollectiblesActionCreators from "CollectiblesActionCreators" /* 8283 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import SKUStore from "SKUStore" /* 6576 */;
import CollectiblesCategoryStore from "CollectiblesCategoryStore" /* 8284 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap;

const useEffect = react.useEffect;
const SKUProductLines = Constants.SKUProductLines;
const result = size.fileFinishedImporting("modules/collectibles/hooks/useFetchCollectiblesProducts.tsx");

export function useFetchCollectiblesProducts(memo, arg1) {
  let closure_1;
  let stateFromStoresArray2;
  let stateFromStoresArray3;
  _require = memo;
  dependencyMap = arg1;
  let obj = require("useStateFromStores");
  const items = [stateFromStoresArray2];
  const stateFromStoresArray = obj.useStateFromStoresArray(items, () => memo.map((item) => stateFromStoresArray2.get(item)));
  let obj2 = require("useStateFromStores");
  const items1 = [stateFromStoresArray3];
  const stateFromStoresArray1 = obj2.useStateFromStoresArray(items1, () => {
    let product;
    return memo.map((item) => product.getProduct(item));
  });
  const items2 = [stateFromStoresArray3];
  const obj4 = require("useStateFromStores");
  stateFromStoresArray2 = obj4.useStateFromStoresArray(items2, () => {
    let productFetch;
    return memo.map((item) => productFetch.getProductFetch(item));
  });
  const items3 = [stateFromStoresArray3];
  const obj5 = require("useStateFromStores");
  stateFromStoresArray3 = obj5.useStateFromStoresArray(items3, () => {
    let productFetchBackedOff;
    return memo.map((item) => productFetchBackedOff.isProductFetchBackedOff(item));
  });
  const items4 = [memo, stateFromStoresArray, stateFromStoresArray2, stateFromStoresArray1, arg1, stateFromStoresArray3];
  let tmp4 = stateFromStoresArray1(() => {
    let tmp6;
    let tmp8;
    const entries = memo.entries();
    const tmp2 = entries[Symbol.iterator]();
    while (tmp2 !== undefined) {
      let tmp5 = _slicedToArray(tmp3, 2);
      [tmp6, tmp8] = tmp5;
      let tmp10 = stateFromStoresArray[tmp6];
      let tmp12 = stateFromStoresArray1[tmp6];
      let tmp14 = stateFromStoresArray2[tmp6];
      let tmp16 = true === closure_1;
      let tmp7 = tmp6;
      let tmp15 = closure_1;
      if (tmp16) {
        let type;
        if (tmp12 != null) {
          type = tmp12.type;
        }
        tmp16 = type === CollectiblesItemType.CollectiblesItemType.BUNDLE;
      }
      if (tmp16) {
        tmp16 = 0 === tmp12.items.length;
      }
      let tmp24 = null != tmp12;
      if (tmp24) {
        tmp24 = !tmp22;
      }
      if (!tmp24) {
        let tmp27 = null != tmp10;
        if (tmp27) {
          tmp27 = tmp10.productLine !== SKUProductLines.COLLECTIBLES;
        }
        tmp24 = tmp27;
      }
      if (!tmp24) {
        let state;
        if (tmp14 != null) {
          state = tmp14.state;
        }
        tmp24 = "fetching" === state;
      }
      if (!tmp24) {
        tmp24 = stateFromStoresArray3[tmp7];
      }
      if (!tmp24) {
        let obj = CollectiblesActionCreators;
        let obj2 = { includeBundles: tmp15 };
        let collectiblesProduct = obj.fetchCollectiblesProduct(tmp8, obj2);
      }
      continue;
    }
  }, items4);
  return stateFromStoresArray1.some((item, index) => {
    let state;
    const tmp = stateFromStoresArray2;
    if (stateFromStoresArray2[index] != null) {
      state = tmp2.state;
    }
    let tmp4 = "fetching" === state;
    if (!tmp4) {
      let tmp6 = null == item;
      if (tmp6) {
        let state1;
        if (tmp[index] != null) {
          state1 = tmp7.state;
        }
        tmp6 = "error" !== state1;
      }
      tmp4 = tmp6;
    }
    return tmp4;
  });
}
