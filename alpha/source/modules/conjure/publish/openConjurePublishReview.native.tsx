// Module ID: 19341
// Function ID: 19342
// Name: openConjurePublishReview
// Dependencies: [19342, 2]
// Exports: openConjurePublishChanges, openConjurePublishReview

// Module 19341 (openConjurePublishReview)
import showConjurePublishSheetDefault from "showConjurePublishSheet" /* 19342 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/publish/openConjurePublishReview.native.tsx");

export function openConjurePublishReview(arg0) {
  showConjurePublishSheetDefault(arg0);
}
export function openConjurePublishChanges() {
  return Promise.resolve("not_listed");
}
