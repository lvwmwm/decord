// Module ID: 10027
// Function ID: 10028
// Name: ContentClassificationReference
// Dependencies: [6922, 2]
// Exports: isAgeRestrictedClassificationReference

// Module 10027 (ContentClassificationReference)
import utils from "utils" /* 6922 */;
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
