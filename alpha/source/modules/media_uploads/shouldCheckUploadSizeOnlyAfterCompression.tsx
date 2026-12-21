// Module ID: 11400
// Function ID: 11401
// Name: shouldCheckUploadSizeOnlyAfterCompression
// Dependencies: [1391, 2116, 2]
// Exports: shouldCheckUploadSizeOnlyAfterCompression

// Module 11400 (shouldCheckUploadSizeOnlyAfterCompression)
import PremiumTypeUtils from "PremiumTypeUtils" /* 2116 */;
import UserStore from "UserStore" /* 1391 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_uploads/shouldCheckUploadSizeOnlyAfterCompression.tsx");

export function shouldCheckUploadSizeOnlyAfterCompression() {
  const obj = PremiumTypeUtils;
  return obj.isPremium(UserStore.getCurrentUser());
}
