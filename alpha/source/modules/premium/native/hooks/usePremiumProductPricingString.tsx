// Module ID: 10615
// Function ID: 10616
// Name: usePremiumProductPricingString
// Dependencies: [1393, 10238, 2182, 2]
// Exports: default

// Module 10615 (usePremiumProductPricingString)
import PremiumConstants from "PremiumConstants" /* 1393 */;
import PremiumUtils from "PremiumUtils" /* 2182 */;
import usePremiumPlanPriceDefault from "usePremiumPlanPrice" /* 10238 */;
import size from "module_2" /* 2 */;

const PRICE_PLACEHOLDER = PremiumConstants.PRICE_PLACEHOLDER;
const result = size.fileFinishedImporting("modules/premium/native/hooks/usePremiumProductPricingString.tsx");

export default function usePremiumProductPricingString(premiumType, planInterval) {
  const tmp = usePremiumPlanPriceDefault;
  const obj = PremiumUtils;
  const tmpResult = tmp(obj.getPlanIdForPremiumType(premiumType, planInterval), { isGift: true });
  let priceString;
  if (tmpResult != null) {
    priceString = tmpResult.priceString;
  }
  if (priceString == null) {
    priceString = PRICE_PLACEHOLDER;
  }
  return priceString;
};
