// Module ID: 10015
// Function ID: 10016
// Name: ContentClassificationReference
// Dependencies: [6904, 2]
// Exports: isAgeRestrictedClassificationReference

// Module 10015 (ContentClassificationReference)
import utils from "utils" /* 6904 */;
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
