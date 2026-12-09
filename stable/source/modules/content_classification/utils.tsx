// Module ID: 5730
// Function ID: 5731
// Name: utils
// Dependencies: [5731, 5733, 2]
// Exports: isAgeRestrictedContentClassification

// Module 5730 (utils)
import ContentClassificationToAgeRestriction from "ContentClassificationToAgeRestriction" /* 5731 */;
import AgeRestrictionStatus from "AgeRestrictionStatus" /* 5733 */;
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
