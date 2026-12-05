// Module ID: 6779
// Function ID: 6780
// Name: utils
// Dependencies: [6780, 6782, 2]
// Exports: isAgeRestrictedContentClassification

// Module 6779 (utils)
import ContentClassificationToAgeRestriction from "ContentClassificationToAgeRestriction" /* 6780 */;
import AgeRestrictionStatus from "AgeRestrictionStatus" /* 6782 */;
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
