// Module ID: 6740
// Function ID: 6741
// Name: utils
// Dependencies: [6741, 6743, 2]
// Exports: isAgeRestrictedContentClassification

// Module 6740 (utils)
import ContentClassificationToAgeRestriction from "ContentClassificationToAgeRestriction" /* 6741 */;
import AgeRestrictionStatus from "AgeRestrictionStatus" /* 6743 */;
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
