// Module ID: 6780
// Function ID: 6781
// Name: utils
// Dependencies: [6781, 6783, 2]
// Exports: isAgeRestrictedContentClassification

// Module 6780 (utils)
import ContentClassificationToAgeRestriction from "ContentClassificationToAgeRestriction" /* 6781 */;
import AgeRestrictionStatus from "AgeRestrictionStatus" /* 6783 */;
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
