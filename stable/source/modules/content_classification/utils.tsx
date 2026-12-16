// Module ID: 6782
// Function ID: 6783
// Name: utils
// Dependencies: [6783, 6785, 2]
// Exports: isAgeRestrictedContentClassification

// Module 6782 (utils)
import ContentClassificationToAgeRestriction from "ContentClassificationToAgeRestriction" /* 6783 */;
import AgeRestrictionStatus from "AgeRestrictionStatus" /* 6785 */;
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
