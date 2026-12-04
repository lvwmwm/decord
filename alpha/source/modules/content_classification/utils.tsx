// Module ID: 6804
// Function ID: 6805
// Name: utils
// Dependencies: [6805, 6807, 2]
// Exports: isAgeRestrictedContentClassification

// Module 6804 (utils)
import ContentClassificationToAgeRestriction from "ContentClassificationToAgeRestriction" /* 6805 */;
import AgeRestrictionStatus from "AgeRestrictionStatus" /* 6807 */;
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
