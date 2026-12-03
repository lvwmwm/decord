// Module ID: 6751
// Function ID: 6752
// Name: AgeRestrictionUtils
// Dependencies: [6743, 2]
// Exports: compare

// Module 6751 (AgeRestrictionUtils)
import AgeRestrictionStatus from "AgeRestrictionStatus" /* 6743 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/shared/modules/content_classification/lib/AgeRestrictionUtils.tsx");

export function compare(arg0, arg1) {
  const prop = AgeRestrictionStatus.AGE_RESTRICTION_STATUS_RESTRICTIVENESS_ORDERING;
  const index = prop.indexOf(arg0);
  const prop1 = AgeRestrictionStatus.AGE_RESTRICTION_STATUS_RESTRICTIVENESS_ORDERING;
  return index - prop1.indexOf(arg1);
}
