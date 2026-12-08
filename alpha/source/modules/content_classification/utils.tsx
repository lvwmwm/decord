// Module ID: 6783
// Function ID: 6784
// Name: utils
// Dependencies: [6784, 6786, 2]
// Exports: isAgeRestrictedContentClassification

// Module 6783 (utils)
import ContentClassificationToAgeRestriction from "ContentClassificationToAgeRestriction" /* 6784 */;
import AgeRestrictionStatus from "AgeRestrictionStatus" /* 6786 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/content_classification/utils.tsx");

export function isAgeRestrictedContentClassification(contentClassification) {
  let tmp = null != contentClassification;
  if (tmp) {
    const obj = { type: ContentClassificationToAgeRestriction.ContentClassificationVariant.MINIMAL, data: contentClassification };
    const contentClassificationToAgeRestriction = ContentClassificationToAgeRestriction.contentClassificationToAgeRestriction;
    ContentClassificationToAgeRestriction;
    const result = contentClassificationToAgeRestriction(obj);
    tmp = result === AgeRestrictionStatus.AgeRestrictionStatus.ADULT;
  }
  return tmp;
}
