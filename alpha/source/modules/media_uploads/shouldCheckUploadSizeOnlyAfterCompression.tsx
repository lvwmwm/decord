// Module ID: 10831
// Function ID: 10832
// Name: shouldCheckUploadSizeOnlyAfterCompression
// Dependencies: [1388, 2112, 2]
// Exports: shouldCheckUploadSizeOnlyAfterCompression

// Module 10831 (shouldCheckUploadSizeOnlyAfterCompression)
import PremiumTypeUtils from "PremiumTypeUtils" /* 2112 */;
import UserStore from "UserStore" /* 1388 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_uploads/shouldCheckUploadSizeOnlyAfterCompression.tsx");

export function shouldCheckUploadSizeOnlyAfterCompression() {
  const obj = PremiumTypeUtils;
  return obj.isPremium(UserStore.getCurrentUser());
}
