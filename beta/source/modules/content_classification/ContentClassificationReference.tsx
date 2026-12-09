// Module ID: 9865
// Function ID: 9866
// Name: ContentClassificationReference
// Dependencies: [6782, 2]
// Exports: isAgeRestrictedClassificationReference

// Module 9865 (ContentClassificationReference)
import utils from "utils" /* 6782 */;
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
