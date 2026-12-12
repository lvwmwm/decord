// Module ID: 9938
// Function ID: 9939
// Name: ContentClassificationReference
// Dependencies: [6837, 2]
// Exports: isAgeRestrictedClassificationReference

// Module 9938 (ContentClassificationReference)
import utils from "utils" /* 6837 */;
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
