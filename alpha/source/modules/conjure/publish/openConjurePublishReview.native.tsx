// Module ID: 19102
// Function ID: 19103
// Name: openConjurePublishReview
// Dependencies: [19103, 2]
// Exports: openConjurePublishChanges, openConjurePublishReview

// Module 19102 (openConjurePublishReview)
import showConjurePublishSheetDefault from "showConjurePublishSheet" /* 19103 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/publish/openConjurePublishReview.native.tsx");

export function openConjurePublishReview(arg0) {
  showConjurePublishSheetDefault(arg0);
}
export function openConjurePublishChanges() {
  return Promise.resolve("not_listed");
}
