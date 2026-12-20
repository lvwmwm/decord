// Module ID: 15113
// Function ID: 15114
// Name: useCanGiftProduct
// Dependencies: [8807, 8434, 8433, 2182, 2120, 2195, 2]
// Exports: useCanGiftProduct

// Module 15113 (useCanGiftProduct)
import PremiumUtilsDefault from "PremiumUtils" /* 2182 */;
import BillingPlatformUtils from "BillingPlatformUtils" /* 2195 */;
import CollectiblesProductUtils from "CollectiblesProductUtils" /* 8433 */;
import CollectiblesUtils from "CollectiblesUtils" /* 8434 */;
import useCurrentUser from "useCurrentUser" /* 8807 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/collectibles/hooks/useCanGiftProduct.tsx");

export function useCanGiftProduct(product) {
  const obj = useCurrentUser;
  const currentUser = obj.useCurrentUser();
  const obj2 = CollectiblesUtils;
  let result = obj2.isPremiumCollectiblesProduct(product);
  const obj3 = CollectiblesUtils;
  const result1 = obj3.isFreeCollectiblesProduct(product);
  const obj4 = CollectiblesProductUtils;
  const result2 = obj4.isOrbsExclusiveProduct(product);
  const obj5 = PremiumUtilsDefault;
  const canUseShopDiscountsResult = obj5.canUseShopDiscounts(currentUser);
  const obj6 = CollectiblesUtils;
  const defaultPriceSetAssignmentPurchaseType = obj6.getDefaultPriceSetAssignmentPurchaseType(canUseShopDiscountsResult);
  const obj7 = CollectiblesUtils;
  const result3 = obj7.extractPriceByPurchaseTypes(product, defaultPriceSetAssignmentPurchaseType);
  if (!result) {
    result = result1;
  }
  if (!result) {
    result = result2;
  }
  if (!result) {
    result = product.type === tmp(2120).CollectiblesItemType.EXTERNAL_SKU;
  }
  if (!result) {
    let currency;
    const shouldHideGiftingForCurrency = CollectiblesUtils.shouldHideGiftingForCurrency;
    CollectiblesUtils;
    if (result3 != null) {
      currency = result3.currency;
    }
    result = shouldHideGiftingForCurrency(currency);
  }
  if (!result) {
    const tmpResult2 = BillingPlatformUtils;
    result = !tmpResult2.isCollectibleGiftingSupported();
  }
  return !result;
}
