// Module ID: 9863
// Function ID: 9864
// Name: ContentClassificationReference
// Dependencies: [6780, 2]
// Exports: isAgeRestrictedClassificationReference

// Module 9863 (ContentClassificationReference)
import utils from "utils" /* 6780 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/content_classification/ContentClassificationReference.tsx");

export function isAgeRestrictedClassificationReference(contentClassification) {
  let loaded;
  if (contentClassification != null) {
    loaded = contentClassification.loaded;
  }
  let result = !loaded;
  if (loaded) {
    const obj = utils;
    result = obj.isAgeRestrictedContentClassification(contentClassification.data);
  }
  return result;
}
