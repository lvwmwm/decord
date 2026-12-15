// Module ID: 19108
// Function ID: 19109
// Name: openConjurePublishReview
// Dependencies: [19109, 2]
// Exports: openConjurePublishChanges, openConjurePublishReview

// Module 19108 (openConjurePublishReview)
import showConjurePublishSheetDefault from "showConjurePublishSheet" /* 19109 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/publish/openConjurePublishReview.native.tsx");

export function openConjurePublishReview(arg0) {
  showConjurePublishSheetDefault(arg0);
}
export function openConjurePublishChanges() {
  return Promise.resolve("not_listed");
}
