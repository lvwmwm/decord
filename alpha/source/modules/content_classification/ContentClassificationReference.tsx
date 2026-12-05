// Module ID: 9891
// Function ID: 9892
// Name: ContentClassificationReference
// Dependencies: [6806, 2]
// Exports: isAgeRestrictedClassificationReference

// Module 9891 (ContentClassificationReference)
import utils from "utils" /* 6806 */;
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
