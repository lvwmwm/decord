// Module ID: 19054
// Function ID: 19055
// Name: openConjurePublishReview
// Dependencies: [19055, 2]
// Exports: openConjurePublishChanges, openConjurePublishReview

// Module 19054 (openConjurePublishReview)
import showConjurePublishSheetDefault from "showConjurePublishSheet" /* 19055 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/publish/openConjurePublishReview.native.tsx");

export function openConjurePublishReview(arg0) {
  showConjurePublishSheetDefault(arg0);
}
export function openConjurePublishChanges() {
  return Promise.resolve("not_listed");
}
