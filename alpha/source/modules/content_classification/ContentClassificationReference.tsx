// Module ID: 10133
// Function ID: 10134
// Name: ContentClassificationReference
// Dependencies: [7003, 2]
// Exports: isAgeRestrictedClassificationReference

// Module 10133 (ContentClassificationReference)
import utils from "utils" /* 7003 */;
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
