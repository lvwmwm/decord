// Module ID: 10485
// Function ID: 10486
// Name: StorefrontNativeUtils
// Dependencies: [19, 10062, 504, 5988, 2]
// Exports: useFormattedSKUPrice

// Module 10485 (StorefrontNativeUtils)
import IAPStoreDefault from "IAPStore" /* 5988 */;
import GPlayActionCreators from "GPlayActionCreators" /* 10062 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/storefront/native/StorefrontNativeUtils.android.tsx");

export function useFormattedSKUPrice(sku) {
  let c0;
  sku = sku.sku;
  _require = undefined;
  let stateFromStores;
  let tmp2;
  if (sku != null) {
    const googleSkuIds = sku.googleSkuIds;
    if (googleSkuIds != null) {
      tmp2 = googleSkuIds[tmp];
    }
  }
  if (tmp2 == null) {
    tmp2 = null;
  }
  _require = tmp2;
  let items = [tmp2];
  const effect = react.useEffect(() => {
    if (null != c0) {
      const items = [tmp];
      const obj = GPlayActionCreators;
      const inAppSkus = obj.loadInAppSkus(items);
    }
  }, items);
  const useStateFromStores = require("get initialized").useStateFromStores;
  const tmp4 = require("get initialized");
  const items1 = [stateFromStores(5988)];
  const items2 = [tmp2];
  stateFromStores = useStateFromStores(items1, () => {
    let product = null;
    if (null != c0) {
      const obj = IAPStoreDefault;
      product = obj.getProduct(tmp);
    }
    return product;
  }, items2);
  const items3 = [stateFromStores];
  return react.useMemo(() => {
    let obj;
    let priceString;
    if (stateFromStores != null) {
      priceString = tmp.priceString;
    }
    if (null != priceString) {
      const obj3 = { normalPrice: null, discountedPrice: null, discountPercent: null, userPrice: null };
      ({ priceString: obj2.normalPrice, priceString: obj2.userPrice } = stateFromStores);
      obj = obj3;
    } else {
      obj = { normalPrice: null, discountedPrice: null, discountPercent: null, userPrice: null };
    }
    return obj;
  }, items3);
}
