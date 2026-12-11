// Module ID: 6831
// Function ID: 6832
// Name: utils
// Dependencies: [6832, 6834, 2]
// Exports: isAgeRestrictedContentClassification

// Module 6831 (utils)
import ContentClassificationToAgeRestriction from "ContentClassificationToAgeRestriction" /* 6832 */;
import AgeRestrictionStatus from "AgeRestrictionStatus" /* 6834 */;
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
