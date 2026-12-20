// Module ID: 19109
// Function ID: 19110
// Name: openConjurePublishReview
// Dependencies: [19110, 2]
// Exports: openConjurePublishChanges, openConjurePublishReview

// Module 19109 (openConjurePublishReview)
import showConjurePublishSheetDefault from "showConjurePublishSheet" /* 19110 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/publish/openConjurePublishReview.native.tsx");

export function openConjurePublishReview(arg0) {
  showConjurePublishSheetDefault(arg0);
}
export function openConjurePublishChanges() {
  return Promise.resolve("not_listed");
}
