// Module ID: 7002
// Function ID: 7003
// Name: utils
// Dependencies: [7003, 7005, 2]
// Exports: isAgeRestrictedContentClassification

// Module 7002 (utils)
import ContentClassificationToAgeRestriction from "ContentClassificationToAgeRestriction" /* 7003 */;
import AgeRestrictionStatus from "AgeRestrictionStatus" /* 7005 */;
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
