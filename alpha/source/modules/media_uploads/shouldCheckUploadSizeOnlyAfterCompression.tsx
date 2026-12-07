// Module ID: 10985
// Function ID: 10986
// Name: shouldCheckUploadSizeOnlyAfterCompression
// Dependencies: [1389, 2113, 2]
// Exports: shouldCheckUploadSizeOnlyAfterCompression

// Module 10985 (shouldCheckUploadSizeOnlyAfterCompression)
import PremiumTypeUtils from "PremiumTypeUtils" /* 2113 */;
import UserStore from "UserStore" /* 1389 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_uploads/shouldCheckUploadSizeOnlyAfterCompression.tsx");

export function shouldCheckUploadSizeOnlyAfterCompression() {
  const obj = PremiumTypeUtils;
  return obj.isPremium(UserStore.getCurrentUser());
}
