// Module ID: 6837
// Function ID: 6838
// Name: utils
// Dependencies: [6838, 6840, 2]
// Exports: isAgeRestrictedContentClassification

// Module 6837 (utils)
import ContentClassificationToAgeRestriction from "ContentClassificationToAgeRestriction" /* 6838 */;
import AgeRestrictionStatus from "AgeRestrictionStatus" /* 6840 */;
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
