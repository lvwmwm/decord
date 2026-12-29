// Module ID: 7003
// Function ID: 7004
// Name: utils
// Dependencies: [7004, 7006, 2]
// Exports: isAgeRestrictedContentClassification

// Module 7003 (utils)
import ContentClassificationToAgeRestriction from "ContentClassificationToAgeRestriction" /* 7004 */;
import AgeRestrictionStatus from "AgeRestrictionStatus" /* 7006 */;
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
