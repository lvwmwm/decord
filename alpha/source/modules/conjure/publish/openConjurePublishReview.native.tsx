// Module ID: 18982
// Function ID: 18983
// Name: openConjurePublishReview
// Dependencies: [18983, 2]
// Exports: openConjurePublishChanges, openConjurePublishReview

// Module 18982 (openConjurePublishReview)
import showConjurePublishSheetDefault from "showConjurePublishSheet" /* 18983 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/publish/openConjurePublishReview.native.tsx");

export function openConjurePublishReview(arg0) {
  showConjurePublishSheetDefault(arg0);
}
export function openConjurePublishChanges() {
  return Promise.resolve("not_listed");
}
