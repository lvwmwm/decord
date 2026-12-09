// Module ID: 6797
// Function ID: 6798
// Name: utils
// Dependencies: [6798, 6800, 2]
// Exports: isAgeRestrictedContentClassification

// Module 6797 (utils)
import ContentClassificationToAgeRestriction from "ContentClassificationToAgeRestriction" /* 6798 */;
import AgeRestrictionStatus from "AgeRestrictionStatus" /* 6800 */;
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
