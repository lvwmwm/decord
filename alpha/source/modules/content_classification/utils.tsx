// Module ID: 6836
// Function ID: 6837
// Name: utils
// Dependencies: [6837, 6839, 2]
// Exports: isAgeRestrictedContentClassification

// Module 6836 (utils)
import ContentClassificationToAgeRestriction from "ContentClassificationToAgeRestriction" /* 6837 */;
import AgeRestrictionStatus from "AgeRestrictionStatus" /* 6839 */;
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
