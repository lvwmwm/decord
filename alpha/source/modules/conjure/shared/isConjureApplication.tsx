// Module ID: 6946
// Function ID: 6947
// Name: isConjureApplication
// Dependencies: [2166, 6935, 2]
// Exports: default

// Module 6946 (isConjureApplication)
import ApplicationStore from "ApplicationStore" /* 2166 */;
import ConjureProjectStore from "ConjureProjectStore" /* 6935 */;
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
