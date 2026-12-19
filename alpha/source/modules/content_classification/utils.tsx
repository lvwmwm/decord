// Module ID: 6904
// Function ID: 6905
// Name: utils
// Dependencies: [6905, 6907, 2]
// Exports: isAgeRestrictedContentClassification

// Module 6904 (utils)
import ContentClassificationToAgeRestriction from "ContentClassificationToAgeRestriction" /* 6905 */;
import AgeRestrictionStatus from "AgeRestrictionStatus" /* 6907 */;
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
