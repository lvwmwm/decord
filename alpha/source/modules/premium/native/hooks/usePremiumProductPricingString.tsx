// Module ID: 10707
// Function ID: 10708
// Name: usePremiumProductPricingString
// Dependencies: [1394, 10330, 2183, 2]
// Exports: default

// Module 10707 (usePremiumProductPricingString)
import PremiumConstants from "PremiumConstants" /* 1394 */;
import PremiumUtils from "PremiumUtils" /* 2183 */;
import usePremiumPlanPriceDefault from "usePremiumPlanPrice" /* 10330 */;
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
