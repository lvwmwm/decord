// Module ID: 11520
// Function ID: 11521
// Name: shouldCheckUploadSizeOnlyAfterCompression
// Dependencies: [1392, 2117, 2]
// Exports: shouldCheckUploadSizeOnlyAfterCompression

// Module 11520 (shouldCheckUploadSizeOnlyAfterCompression)
import PremiumTypeUtils from "PremiumTypeUtils" /* 2117 */;
import UserStore from "UserStore" /* 1392 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_uploads/shouldCheckUploadSizeOnlyAfterCompression.tsx");

export function shouldCheckUploadSizeOnlyAfterCompression() {
  const obj = PremiumTypeUtils;
  return obj.isPremium(UserStore.getCurrentUser());
}
