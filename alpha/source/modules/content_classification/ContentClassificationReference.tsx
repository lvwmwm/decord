// Module ID: 9890
// Function ID: 9891
// Name: ContentClassificationReference
// Dependencies: [6804, 2]
// Exports: isAgeRestrictedClassificationReference

// Module 9890 (ContentClassificationReference)
import utils from "utils" /* 6804 */;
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
