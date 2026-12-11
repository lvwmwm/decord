// Module ID: 10476
// Function ID: 10477
// Name: useGiftStyles
// Dependencies: [1391, 2]
// Exports: useGiftStyles

// Module 10476 (useGiftStyles)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import size from "module_2" /* 2 */;

const PremiumGiftStyles = PremiumConstants.PremiumGiftStyles;
const result = size.fileFinishedImporting("modules/premium/gifting/hooks/useGiftStyles.tsx");

export function useGiftStyles() {
  const items = [PremiumGiftStyles.STANDARD_BOX];
  return items;
}
