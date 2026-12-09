// Module ID: 5729
// Function ID: 5730
// Name: ContentClassificationReference
// Dependencies: [5730, 2]
// Exports: isAgeRestrictedClassificationReference

// Module 5729 (ContentClassificationReference)
import utils from "utils" /* 5730 */;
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
