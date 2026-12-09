// Module ID: 9885
// Function ID: 9886
// Name: ContentClassificationReference
// Dependencies: [6797, 2]
// Exports: isAgeRestrictedClassificationReference

// Module 9885 (ContentClassificationReference)
import utils from "utils" /* 6797 */;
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
