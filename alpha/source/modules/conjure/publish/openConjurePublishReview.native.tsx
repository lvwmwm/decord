// Module ID: 19461
// Function ID: 19462
// Name: openConjurePublishReview
// Dependencies: [5481, 7925, 12599, 19462, 2]
// Exports: openConjurePublishChanges, openConjurePublishReview

// Module 19461 (openConjurePublishReview)
import conjurePublishReview from "conjurePublishReview" /* 12599 */;
import showConjurePublishSheetDefault from "showConjurePublishSheet" /* 19462 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5481 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7925 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/publish/openConjurePublishReview.native.tsx");

export function openConjurePublishReview(projectId) {
  let entryPoint;
  let publishOptions;
  ({ publishOptions, entryPoint } = projectId);
  const project = ConjureProjectStore.getProject(projectId.projectId);
  const openAddToServer = publishOptions.platform.openAddToServer;
  if (null != openAddToServer) {
    let install_scope;
    if (project != null) {
      install_scope = project.install_scope;
    }
    if ("guild" === install_scope) {
      const obj = conjurePublishReview;
      if ("first_publish" === obj.conjurePublishReviewReason(project, tmp2, null)) {
        openAddToServer(entryPoint);
      }
    }
  }
  showConjurePublishSheetDefault(projectId);
}
export function openConjurePublishChanges(arg0) {
  return showConjurePublishSheetDefault(arg0, "changes");
}
