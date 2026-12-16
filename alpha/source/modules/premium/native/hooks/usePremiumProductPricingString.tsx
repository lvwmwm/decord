// Module ID: 10587
// Function ID: 10588
// Name: usePremiumProductPricingString
// Dependencies: [1392, 10210, 2181, 2]
// Exports: default

// Module 10587 (usePremiumProductPricingString)
import PremiumConstants from "PremiumConstants" /* 1392 */;
import PremiumUtils from "PremiumUtils" /* 2181 */;
import usePremiumPlanPriceDefault from "usePremiumPlanPrice" /* 10210 */;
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
