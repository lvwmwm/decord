// Module ID: 10680
// Function ID: 10681
// Name: useGiftStyles
// Dependencies: [1394, 2]
// Exports: useGiftStyles

// Module 10680 (useGiftStyles)
import PremiumConstants from "PremiumConstants" /* 1394 */;
import size from "module_2" /* 2 */;

const PremiumGiftStyles = PremiumConstants.PremiumGiftStyles;
const result = size.fileFinishedImporting("modules/premium/gifting/hooks/useGiftStyles.tsx");

export function useGiftStyles() {
  const items = [PremiumGiftStyles.STANDARD_BOX];
  return items;
}
