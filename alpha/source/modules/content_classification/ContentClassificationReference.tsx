// Module ID: 9827
// Function ID: 9828
// Name: ContentClassificationReference
// Dependencies: [6740, 2]
// Exports: isAgeRestrictedClassificationReference

// Module 9827 (ContentClassificationReference)
import utils from "utils" /* 6740 */;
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
