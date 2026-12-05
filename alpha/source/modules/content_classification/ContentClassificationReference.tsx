// Module ID: 9862
// Function ID: 9863
// Name: ContentClassificationReference
// Dependencies: [6779, 2]
// Exports: isAgeRestrictedClassificationReference

// Module 9862 (ContentClassificationReference)
import utils from "utils" /* 6779 */;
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
