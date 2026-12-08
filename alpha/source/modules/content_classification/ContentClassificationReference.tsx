// Module ID: 9869
// Function ID: 9870
// Name: ContentClassificationReference
// Dependencies: [6783, 2]
// Exports: isAgeRestrictedClassificationReference

// Module 9869 (ContentClassificationReference)
import utils from "utils" /* 6783 */;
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
