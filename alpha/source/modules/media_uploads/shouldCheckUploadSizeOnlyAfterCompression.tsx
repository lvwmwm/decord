// Module ID: 11050
// Function ID: 11051
// Name: shouldCheckUploadSizeOnlyAfterCompression
// Dependencies: [1389, 2114, 2]
// Exports: shouldCheckUploadSizeOnlyAfterCompression

// Module 11050 (shouldCheckUploadSizeOnlyAfterCompression)
import PremiumTypeUtils from "PremiumTypeUtils" /* 2114 */;
import UserStore from "UserStore" /* 1389 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_uploads/shouldCheckUploadSizeOnlyAfterCompression.tsx");

export function shouldCheckUploadSizeOnlyAfterCompression() {
  const obj = PremiumTypeUtils;
  return obj.isPremium(UserStore.getCurrentUser());
}
