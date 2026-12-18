// Module ID: 6932
// Function ID: 6933
// Name: utils
// Dependencies: [6933, 6935, 2]
// Exports: isAgeRestrictedContentClassification

// Module 6932 (utils)
import ContentClassificationToAgeRestriction from "ContentClassificationToAgeRestriction" /* 6933 */;
import AgeRestrictionStatus from "AgeRestrictionStatus" /* 6935 */;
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
