// Module ID: 18547
// Function ID: 18548
// Name: useCollectiblesShopSearchProducts
// Dependencies: [19, 9769, 17605, 17604, 2]
// Exports: useCollectiblesShopSearchProducts

// Module 18547 (useCollectiblesShopSearchProducts)
import useCollectiblesShopProducts from "useCollectiblesShopProducts" /* 9769 */;
import useBadBundleFilter from "useBadBundleFilter" /* 17604 */;
import useAndroidUnsyncedFilter from "useAndroidUnsyncedFilter" /* 17605 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/collectibles/native/hooks/useCollectiblesShopSearchProducts.tsx");

export function useCollectiblesShopSearchProducts(skus) {
  let items;
  let closure_0 = skus;
  const obj = useCollectiblesShopProducts;
  const collectiblesShopProducts = obj.useCollectiblesShopProducts(skus, { needsCategory: false, flattenVariants: true });
  const obj2 = useAndroidUnsyncedFilter;
  const androidUnsyncedFilter = obj2.useAndroidUnsyncedFilter();
  const obj3 = useBadBundleFilter;
  const badBundleFilter = obj3.useBadBundleFilter();
  const obj4 = {
    products: react.useMemo(() => {
      const mapped = closure_0.map((item) => {
        let product;
        if (collectiblesShopProducts[item] != null) {
          product = tmp.product;
        }
        return product;
      });
      return badBundleFilter(androidUnsyncedFilter(mapped.filter((item) => null != item)));
    }, items),
    isLoadingProducts: skus.some((item) => {
      let state;
      if (collectiblesShopProducts[item] != null) {
        state = tmp.state;
      }
      return "loading" === state;
    })
  };
  items = [skus, collectiblesShopProducts, androidUnsyncedFilter, badBundleFilter];
  return obj4;
}
