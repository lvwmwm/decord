// Module ID: 11221
// Function ID: 11222
// Name: isConjureApplication
// Dependencies: [2174, 5552, 2]
// Exports: default

// Module 11221 (isConjureApplication)
import ApplicationStore from "ApplicationStore" /* 2174 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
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
