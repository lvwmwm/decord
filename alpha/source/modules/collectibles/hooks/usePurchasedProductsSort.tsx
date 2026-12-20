// Module ID: 17486
// Function ID: 17487
// Name: usePurchasedProductsSort
// Dependencies: [19, 8438, 2120, 8433, 563, 2]
// Exports: usePurchasedProductsSort, usePurchasedSkuIdsSort

// Module 17486 (usePurchasedProductsSort)
import react from "react" /* 19 */;
import CollectiblesPurchaseStore from "CollectiblesPurchaseStore" /* 8438 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap;

const f115364 = () => purchases.purchases;
let useMemo = react.useMemo;
let closure_4 = { NOT_PURCHASED: 0, [0]: "NOT_PURCHASED", PARTIAL_OWNED_BUNDLE: 1, [1]: "PARTIAL_OWNED_BUNDLE", PURCHASED: 2, [2]: "PURCHASED" };
const result = size.fileFinishedImporting("modules/collectibles/hooks/usePurchasedProductsSort.tsx");

export function usePurchasedProductsSort(memo) {
  let closure_1;
  let constants;
  _require = memo;
  const obj = require("useStateFromStores");
  let items = [CollectiblesPurchaseStore];
  const stateFromStores = obj.useStateFromStores(items, f115364);
  const items1 = [stateFromStores];
  const tmp2 = useMemo(() => {
    const items = [...stateFromStores];
    return items.map((item) => {
      let tmp;
      [tmp] = item;
      return tmp;
    });
  }, items1);
  dependencyMap = tmp2;
  let items2 = [memo, tmp2];
  return useMemo(() => {
    let items = [...closure_0];
    return items.sort((type, type2) => {
      let NOT_PURCHASED;
      let tmp4;
      let closure_0 = closure_1_1;
      if (type.type === closure_0(closure_1[2]).CollectiblesItemType.BUNDLE) {
        let PARTIAL_OWNED_BUNDLE;
        const items = type.items;
        if (items.some((skuId) => closure_0.includes(skuId.skuId))) {
          NOT_PURCHASED = constants.PARTIAL_OWNED_BUNDLE;
          tmp4 = constants;
        }
        if (type2.type === closure_0(closure_1[2]).CollectiblesItemType.BUNDLE) {
          const items2 = type2.items;
          if (items2.some((skuId) => closure_0.includes(skuId.skuId))) {
            PARTIAL_OWNED_BUNDLE = tmp4.PARTIAL_OWNED_BUNDLE;
          }
          return NOT_PURCHASED - PARTIAL_OWNED_BUNDLE;
        }
        const tmpResult = closure_0(closure_1[3]);
        if (tmpResult.getIsVariantProduct(type2)) {
          const variants2 = type2.variants;
          PARTIAL_OWNED_BUNDLE = variants2.every((skuId) => closure_0.includes(skuId.skuId)) ? tmp4.PURCHASED : tmp4.NOT_PURCHASED;
        } else {
          PARTIAL_OWNED_BUNDLE = obj.includes(type2.skuId) ? tmp4.PURCHASED : tmp4.NOT_PURCHASED;
        }
      }
      const tmpResult2 = closure_0(closure_1[3]);
      if (tmpResult2.getIsVariantProduct(type)) {
        let NOT_PURCHASED2;
        let tmp6;
        const variants = type.variants;
        if (variants.every((skuId) => closure_0.includes(skuId.skuId))) {
          NOT_PURCHASED2 = tmp5.PURCHASED;
          tmp6 = tmp5;
        } else {
          NOT_PURCHASED2 = tmp5.NOT_PURCHASED;
          tmp6 = tmp5;
        }
        tmp4 = tmp6;
        NOT_PURCHASED = NOT_PURCHASED2;
      } else if (closure_1_1.includes(type.skuId)) {
        NOT_PURCHASED = tmp3.PURCHASED;
        tmp4 = tmp3;
      } else {
        NOT_PURCHASED = tmp3.NOT_PURCHASED;
        tmp4 = tmp3;
      }
    });
  }, items2);
}
export function usePurchasedSkuIdsSort(arg0, arg1) {
  let closure_0;
  let closure_1;
  let closure_2;
  let constants;
  let purchases;
  _require = arg0;
  dependencyMap = arg1;
  let obj = require("useStateFromStores");
  let items = [CollectiblesPurchaseStore];
  const stateFromStores = obj.useStateFromStores(items, f115364);
  const items1 = [stateFromStores];
  const tmp2 = useMemo(() => {
    const items = [...stateFromStores];
    return items.map((item) => {
      let tmp;
      [tmp] = item;
      return tmp;
    });
  }, items1);
  useMemo = tmp2;
  const items2 = [arg0, arg1, tmp2];
  return useMemo(() => {
    function getSkuPurchaseStatus(arg0) {
      let NOT_PURCHASED;
      let product;
      if (closure_1_1[arg0] != null) {
        product = tmp.product;
      }
      if (null != product) {
        let PARTIAL_OWNED_BUNDLE;
        getSkuPurchaseStatus = closure_1_2;
        const obj = closure_1_2;
        const tmp4 = getSkuPurchaseStatus;
        const tmp5 = closure_1;
        if (product.type === getSkuPurchaseStatus(closure_1[2]).CollectiblesItemType.BUNDLE) {
          const items = product.items;
          if (items.some((skuId) => closure_0.includes(skuId.skuId))) {
            PARTIAL_OWNED_BUNDLE = constants.PARTIAL_OWNED_BUNDLE;
          }
          NOT_PURCHASED = PARTIAL_OWNED_BUNDLE;
        }
        const tmp4Result = tmp4(tmp5[3]);
        if (tmp4Result.getIsVariantProduct(product)) {
          const variants = product.variants;
          PARTIAL_OWNED_BUNDLE = variants.every((skuId) => closure_0.includes(skuId.skuId)) ? tmp7.PURCHASED : tmp7.NOT_PURCHASED;
        } else {
          PARTIAL_OWNED_BUNDLE = obj.includes(product.skuId) ? tmp6.PURCHASED : tmp6.NOT_PURCHASED;
        }
      } else {
        NOT_PURCHASED = constants.NOT_PURCHASED;
      }
      return NOT_PURCHASED;
    }
    let items = [...getSkuPurchaseStatus];
    return items.sort((arg0, arg1) => {
      const tmp = getSkuPurchaseStatus(arg0);
      return tmp - getSkuPurchaseStatus(arg1);
    });
  }, items2);
}
