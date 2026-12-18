// Module ID: 10043
// Function ID: 10044
// Name: ContentClassificationReference
// Dependencies: [6932, 2]
// Exports: isAgeRestrictedClassificationReference

// Module 10043 (ContentClassificationReference)
import utils from "utils" /* 6932 */;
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
