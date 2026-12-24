// Module ID: 10129
// Function ID: 10130
// Name: ContentClassificationReference
// Dependencies: [7000, 2]
// Exports: isAgeRestrictedClassificationReference

// Module 10129 (ContentClassificationReference)
import utils from "utils" /* 7000 */;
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
