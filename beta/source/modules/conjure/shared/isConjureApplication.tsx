// Module ID: 7003
// Function ID: 7004
// Name: isConjureApplication
// Dependencies: [2166, 6992, 2]
// Exports: default

// Module 7003 (isConjureApplication)
import ApplicationStore from "ApplicationStore" /* 2166 */;
import ConjureProjectStore from "ConjureProjectStore" /* 6992 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/conjure/shared/isConjureApplication.tsx");

export default function isConjureApplication(applicationId) {
  const application = ApplicationStore.getApplication(applicationId);
  let conjureProjectId;
  if (application != null) {
    conjureProjectId = application.conjureProjectId;
  }
  const result = null != conjureProjectId || ConjureProjectStore.isConjureProjectApplication(applicationId);
  return result;
};
