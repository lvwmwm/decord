// Module ID: 8418
// Function ID: 8419
// Name: FamilyCenterInvoiceUtils
// Dependencies: [1393, 12, 2]
// Exports: getPrimaryInvoiceItem

// Module 8418 (FamilyCenterInvoiceUtils)
import PremiumConstants from "PremiumConstants" /* 1393 */;
import size from "module_2" /* 2 */;

let map, set;

function getProductId(nextResult) {
  let sku_id = nextResult.subscription_plan_id;
  if (sku_id == null) {
    sku_id = nextResult.sku_id;
  }
  return sku_id;
}
const PREMIUM_PLANS = PremiumConstants.PREMIUM_PLANS;
let result = size.fileFinishedImporting("modules/parent_tools/FamilyCenterInvoiceUtils.tsx");

export function getPrimaryInvoiceItem(invoice_items) {
  if (null != invoice_items) {
    const _Map = Map;
    const self = this;
    const self2 = this;
    map = new Map();
    const iter = invoice_items[Symbol.iterator]();
    let num = 0;
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp7 = nextResult;
      let tmp9 = getProductId(nextResult);
      set = map.set;
      let num2 = map.get(tmp9);
      if (num2 == null) {
        num2 = 0;
      }
      let result = set(tmp9, num2 + tmp7.amount);
      continue;
    }
    function getProductTotal(subscription_plan_id) {
      let sku_id = subscription_plan_id.subscription_plan_id;
      const get = map.get;
      if (sku_id == null) {
        sku_id = subscription_plan_id.sku_id;
      }
      let num = get(sku_id);
      if (num == null) {
        num = 0;
      }
      return num;
    }
    const found = invoice_items.filter((subscription_plan_id) => {
      if (typeof getProductTotal === "function") {
        let sku_id = subscription_plan_id.subscription_plan_id;
        const get = map.get;
        if (sku_id == null) {
          sku_id = subscription_plan_id.sku_id;
        }
        let num = get(sku_id);
        if (num == null) {
          num = 0;
        }
        return num > 0;
      } else {
        throw new TypeError("Trying to call a non-function");
      }
    });
    let found1 = found.find((subscription_plan_id) => set.has(subscription_plan_id.subscription_plan_id));
    if (found1 == null) {
      const obj2 = map(getProductTotal[1]);
      found1 = obj2.maxBy(found, getProductTotal);
    }
    if (found1 == null) {
      found1 = invoice_items[0];
    }
    return found1;
  }
}
