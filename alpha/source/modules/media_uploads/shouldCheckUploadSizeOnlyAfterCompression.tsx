// Module ID: 11158
// Function ID: 11159
// Name: shouldCheckUploadSizeOnlyAfterCompression
// Dependencies: [1390, 2115, 2]
// Exports: shouldCheckUploadSizeOnlyAfterCompression

// Module 11158 (shouldCheckUploadSizeOnlyAfterCompression)
import PremiumTypeUtils from "PremiumTypeUtils" /* 2115 */;
import UserStore from "UserStore" /* 1390 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_uploads/shouldCheckUploadSizeOnlyAfterCompression.tsx");

export function shouldCheckUploadSizeOnlyAfterCompression() {
  const obj = PremiumTypeUtils;
  return obj.isPremium(UserStore.getCurrentUser());
}
