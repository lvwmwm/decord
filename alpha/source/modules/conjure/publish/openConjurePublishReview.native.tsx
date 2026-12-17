// Module ID: 19380
// Function ID: 19381
// Name: openConjurePublishReview
// Dependencies: [19381, 2]
// Exports: openConjurePublishChanges, openConjurePublishReview

// Module 19380 (openConjurePublishReview)
import showConjurePublishSheetDefault from "showConjurePublishSheet" /* 19381 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/publish/openConjurePublishReview.native.tsx");

export function openConjurePublishReview(arg0) {
  showConjurePublishSheetDefault(arg0);
}
export function openConjurePublishChanges(arg0) {
  return showConjurePublishSheetDefault(arg0, "changes");
}
