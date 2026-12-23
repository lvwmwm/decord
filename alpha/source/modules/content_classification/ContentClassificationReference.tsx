// Module ID: 10131
// Function ID: 10132
// Name: ContentClassificationReference
// Dependencies: [7002, 2]
// Exports: isAgeRestrictedClassificationReference

// Module 10131 (ContentClassificationReference)
import utils from "utils" /* 7002 */;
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
