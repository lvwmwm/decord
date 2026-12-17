// Module ID: 6922
// Function ID: 6923
// Name: utils
// Dependencies: [6923, 6925, 2]
// Exports: isAgeRestrictedContentClassification

// Module 6922 (utils)
import ContentClassificationToAgeRestriction from "ContentClassificationToAgeRestriction" /* 6923 */;
import AgeRestrictionStatus from "AgeRestrictionStatus" /* 6925 */;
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
