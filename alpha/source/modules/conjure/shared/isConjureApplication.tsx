// Module ID: 12198
// Function ID: 12199
// Name: isConjureApplication
// Dependencies: [2171, 5387, 2]
// Exports: default

// Module 12198 (isConjureApplication)
import ApplicationStore from "ApplicationStore" /* 2171 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5387 */;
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
