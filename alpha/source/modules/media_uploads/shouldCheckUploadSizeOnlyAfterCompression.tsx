// Module ID: 10948
// Function ID: 10949
// Name: shouldCheckUploadSizeOnlyAfterCompression
// Dependencies: [1389, 2113, 2]
// Exports: shouldCheckUploadSizeOnlyAfterCompression

// Module 10948 (shouldCheckUploadSizeOnlyAfterCompression)
import PremiumTypeUtils from "PremiumTypeUtils" /* 2113 */;
import UserStore from "UserStore" /* 1389 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_uploads/shouldCheckUploadSizeOnlyAfterCompression.tsx");

export function shouldCheckUploadSizeOnlyAfterCompression() {
  const obj = PremiumTypeUtils;
  return obj.isPremium(UserStore.getCurrentUser());
}
