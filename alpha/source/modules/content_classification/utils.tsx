// Module ID: 6907
// Function ID: 6908
// Name: utils
// Dependencies: [6908, 6910, 2]
// Exports: isAgeRestrictedContentClassification

// Module 6907 (utils)
import ContentClassificationToAgeRestriction from "ContentClassificationToAgeRestriction" /* 6908 */;
import AgeRestrictionStatus from "AgeRestrictionStatus" /* 6910 */;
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
