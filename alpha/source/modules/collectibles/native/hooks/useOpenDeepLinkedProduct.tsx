// Module ID: 18538
// Function ID: 18539
// Name: useOpenDeepLinkedProduct
// Dependencies: [19, 8568, 504, 9775, 8536, 5835, 8925, 2]
// Exports: default

// Module 18538 (useOpenDeepLinkedProduct)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import CollectiblesProductUtils from "CollectiblesProductUtils" /* 8536 */;
import react_mod from "react" /* 19 */;
import CollectiblesShopStore from "CollectiblesShopStore" /* 8568 */;
import size from "module_2" /* 2 */;

let react = react_mod;
let result = size.fileFinishedImporting("modules/collectibles/native/hooks/useOpenDeepLinkedProduct.tsx");

export default function useOpenDeepLinkedProduct(analyticsLocations) {
  let initialProductSkuId;
  analyticsLocations = analyticsLocations.analyticsLocations;
  const shopAnalyticsContext = analyticsLocations.shopAnalyticsContext;
  let stateFromStores;
  react = undefined;
  const enabled = analyticsLocations.enabled;
  let obj = analyticsLocations(stateFromStores[2]);
  const items = [CollectiblesShopStore];
  stateFromStores = undefined;
  if (enabled) {
    stateFromStores = obj.useStateFromStores(items, () => initialProductSkuId.initialProductSkuId);
  }
  let str = stateFromStores;
  const useCollectiblesShopProduct = tmp(tmp2[3]).useCollectiblesShopProduct;
  analyticsLocations(stateFromStores[3]);
  if (stateFromStores == null) {
    str = "";
  }
  let obj2 = { needsCategory: false, seedCategoryStore: true, shouldFetchProduct: null != stateFromStores };
  const product = useCollectiblesShopProduct(str, obj2).product;
  react = product;
  const items1 = [stateFromStores, product, analyticsLocations, shopAnalyticsContext];
  const effect = react.useEffect(() => {
    if (null != stateFromStores) {
      if (null != product) {
        let num = 0;
        const obj4 = CollectiblesProductUtils;
        const tmp8 = require;
        if (obj4.getIsVariantProduct(product)) {
          const _Math = Math;
          const variants = tmp7.variants;
          num = Math.max(0, variants.findIndex((skuId) => skuId.skuId === stateFromStores));
        }
        const obj = ActionSheetActionCreatorsDefault;
        obj.hideActionSheet();
        const obj2 = { product, initialVariantIndex: num, analyticsLocations, shopAnalyticsContext };
        const tmp8Result = tmp8(8925);
        const result = tmp8Result.openProductDetailsActionSheet(obj2);
      }
    }
  }, items1);
};
