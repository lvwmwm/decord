// Module ID: 10563
// Function ID: 10564
// Name: useGiftStyles
// Dependencies: [1392, 2]
// Exports: useGiftStyles

// Module 10563 (useGiftStyles)
import PremiumConstants from "PremiumConstants" /* 1392 */;
import size from "module_2" /* 2 */;

const PremiumGiftStyles = PremiumConstants.PremiumGiftStyles;
const result = size.fileFinishedImporting("modules/premium/gifting/hooks/useGiftStyles.tsx");

export function useGiftStyles() {
  const items = [PremiumGiftStyles.STANDARD_BOX];
  return items;
}
