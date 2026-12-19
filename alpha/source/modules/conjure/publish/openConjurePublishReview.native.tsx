// Module ID: 19418
// Function ID: 19419
// Name: openConjurePublishReview
// Dependencies: [5453, 7897, 12683, 19419, 2]
// Exports: openConjurePublishChanges, openConjurePublishReview

// Module 19418 (openConjurePublishReview)
import conjurePublishReview from "conjurePublishReview" /* 12683 */;
import showConjurePublishSheetDefault from "showConjurePublishSheet" /* 19419 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5453 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7897 */;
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
