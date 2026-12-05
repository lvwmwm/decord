// Module ID: 6806
// Function ID: 6807
// Name: utils
// Dependencies: [6807, 6809, 2]
// Exports: isAgeRestrictedContentClassification

// Module 6806 (utils)
import ContentClassificationToAgeRestriction from "ContentClassificationToAgeRestriction" /* 6807 */;
import AgeRestrictionStatus from "AgeRestrictionStatus" /* 6809 */;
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
