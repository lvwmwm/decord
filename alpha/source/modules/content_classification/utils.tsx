// Module ID: 7000
// Function ID: 7001
// Name: utils
// Dependencies: [7001, 7003, 2]
// Exports: isAgeRestrictedContentClassification

// Module 7000 (utils)
import ContentClassificationToAgeRestriction from "ContentClassificationToAgeRestriction" /* 7001 */;
import AgeRestrictionStatus from "AgeRestrictionStatus" /* 7003 */;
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
