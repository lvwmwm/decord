// Module ID: 11996
// Function ID: 11997
// Name: isConjureApplication
// Dependencies: [2168, 5338, 2]
// Exports: default

// Module 11996 (isConjureApplication)
import ApplicationStore from "ApplicationStore" /* 2168 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5338 */;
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
