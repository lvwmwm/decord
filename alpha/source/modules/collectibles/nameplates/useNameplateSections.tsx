// Module ID: 17046
// Function ID: 17047
// Name: useNameplateSections
// Dependencies: [32, 19, 8522, 8538, 1073, 563, 8534, 1114, 8895, 2]
// Exports: default

// Module 17046 (useNameplateSections)
import react from "react" /* 19 */;
import intl4 from "intl" /* 1114 */;
import CollectiblesUtils from "CollectiblesUtils" /* 8534 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import CollectiblesCategoryStore from "CollectiblesCategoryStore" /* 8522 */;
import CollectiblesPurchaseStore from "CollectiblesPurchaseStore" /* 8538 */;
import CollectiblesShopConstants from "CollectiblesShopConstants" /* 1073 */;
import size from "module_2" /* 2 */;

let dependencyMap, premium_purchase;

const useMemo = react.useMemo;
const NONE_ITEM = CollectiblesShopConstants.NONE_ITEM;
const SHOP_ITEM = CollectiblesShopConstants.SHOP_ITEM;
const Section = { PURCHASE: "purchase", PREMIUM_PURCHASE: "premium_purchase", PREVIEW: "preview" };
let result = size.fileFinishedImporting("modules/collectibles/nameplates/useNameplateSections.tsx");

export default function useNameplateSections() {
  let closure_2;
  let first;
  let purchases;
  let stateFromStores;
  let tmp4;
  let obj = stateFromStores(563);
  let items = [CollectiblesPurchaseStore];
  stateFromStores = obj.useStateFromStores(items, () => purchases.purchases);
  let obj2 = stateFromStores(563);
  let items1 = [CollectiblesCategoryStore];
  [first, tmp4] = obj2.useStateFromStoresArray(items1, () => {
    const items = [, ];
    ({ categories: arr[0], products: arr[1] } = CollectiblesCategoryStore);
    return items;
  });
  dependencyMap = tmp4;
  const items2 = [first, tmp4, stateFromStores];
  const tmp5 = useMemo(() => {
    let intl;
    let intl2;
    let intl3;
    let items;
    let obj = CollectiblesUtils;
    const nameplates = obj.getNameplates(stateFromStores, first);
    const reduced = nameplates.reduce((premium_purchase, skuId) => {
      let result;
      const value = closure_1_0.get(skuId.skuId);
      const value2 = closure_1_2.get(skuId.skuId);
      if (null != value) {
        const obj2 = stateFromStores(closure_2[6]);
        result = obj2.isPremiumCollectiblesPurchase(value);
      } else {
        const obj = stateFromStores(closure_2[6]);
        result = obj.isPremiumCollectiblesProduct(value2);
      }
      let flag;
      if (value2 != null) {
        flag = value2.isCategoryReward;
      }
      if (flag == null) {
        flag = false;
      }
      if (result) {
        premium_purchase = premium_purchase.premium_purchase;
        premium_purchase.push(skuId);
      } else if (null != value) {
        const purchase = premium_purchase.purchase;
        purchase.push(skuId);
      } else if (!flag) {
        const preview = premium_purchase.preview;
        preview.push(skuId);
      }
      return premium_purchase;
    }, { purchase: [], premium_purchase: [], preview: [] });
    let obj2 = { section: obj.PURCHASE, items, height: 12, header: intl.string(intl4.t.WfGV52) };
    items = [NONE_ITEM, SHOP_ITEM, ...reduced.purchase];
    intl = intl4.intl;
    const items1 = [obj2, , ];
    const obj3 = { section: obj.PREMIUM_PURCHASE, items: reduced.premium_purchase, height: 12, header: intl2.string(intl4.t.TiLCgw) };
    intl2 = intl4.intl;
    items1[1] = obj3;
    const obj4 = { section: obj.PREVIEW, items: reduced.preview, height: 12, header: intl3.string(intl4.t["1vbbee"]) };
    intl3 = intl4.intl;
    items1[2] = obj4;
    return items1.filter((items) => items.items.length > 0);
  }, items2);
  return first(8895)(tmp5, obj.PREVIEW);
};
export { Section };
export { NONE_ITEM };
export { SHOP_ITEM };
