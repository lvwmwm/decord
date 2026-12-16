// Module ID: 12405
// Function ID: 12406
// Name: isConjureApplication
// Dependencies: [2172, 5489, 2]
// Exports: default

// Module 12405 (isConjureApplication)
import ApplicationStore from "ApplicationStore" /* 2172 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5489 */;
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
