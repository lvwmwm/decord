// Module ID: 10486
// Function ID: 10487
// Name: useSlayerStorefrontExternalGatewayFacet
// Dependencies: [19, 1071, 2]
// Exports: default

// Module 10486 (useSlayerStorefrontExternalGatewayFacet)
import react from "react" /* 19 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let googleSkuIds;

let useMemo = react.useMemo;
let closure_1 = Constants.PriceSetAssignmentPurchaseTypes;
const result = size.fileFinishedImporting("modules/slayer_storefront/native/hooks/useSlayerStorefrontExternalGatewayFacet.android.tsx");

export default function useSlayerStorefrontExternalGatewayFacet(arg0, arg1) {
  useMemo = arg0;
  closure_1 = arg1;
  let items = [arg0, arg1];
  return useMemo(() => {
    let items;
    let tmp2;
    if (googleSkuIds != null) {
      googleSkuIds = googleSkuIds.googleSkuIds;
      if (googleSkuIds != null) {
        tmp2 = googleSkuIds[tmp];
      }
    }
    if (null != tmp2) {
      const obj = { line_items: items };
      items = [{ external_product_id: tmp2 }];
      return obj;
    }
  }, items);
};
