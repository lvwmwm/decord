// Module ID: 10573
// Function ID: 10574
// Name: useGiftStyles
// Dependencies: [1393, 2]
// Exports: useGiftStyles

// Module 10573 (useGiftStyles)
import PremiumConstants from "PremiumConstants" /* 1393 */;
import size from "module_2" /* 2 */;

const PremiumGiftStyles = PremiumConstants.PremiumGiftStyles;
const result = size.fileFinishedImporting("modules/premium/gifting/hooks/useGiftStyles.tsx");

export function useGiftStyles() {
  const items = [PremiumGiftStyles.STANDARD_BOX];
  return items;
}
