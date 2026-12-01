// Module ID: 5673
// Function ID: 5674
// Name: utils
// Dependencies: [5674, 5676, 2]
// Exports: isAgeRestrictedContentClassification

// Module 5673 (utils)
import ContentClassificationToAgeRestriction from "ContentClassificationToAgeRestriction" /* 5674 */;
import AgeRestrictionStatus from "AgeRestrictionStatus" /* 5676 */;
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
