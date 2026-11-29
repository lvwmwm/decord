// Module ID: 10782
// Function ID: 10783
// Name: shouldCheckUploadSizeOnlyAfterCompression
// Dependencies: [1387, 2109, 2]
// Exports: shouldCheckUploadSizeOnlyAfterCompression

// Module 10782 (shouldCheckUploadSizeOnlyAfterCompression)
import PremiumTypeUtils from "PremiumTypeUtils" /* 2109 */;
import UserStore from "UserStore" /* 1387 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_uploads/shouldCheckUploadSizeOnlyAfterCompression.tsx");

export function shouldCheckUploadSizeOnlyAfterCompression() {
  const obj = PremiumTypeUtils;
  return obj.isPremium(UserStore.getCurrentUser());
}
