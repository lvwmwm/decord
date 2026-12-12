// Module ID: 12274
// Function ID: 12275
// Name: isConjureApplication
// Dependencies: [2171, 5423, 2]
// Exports: default

// Module 12274 (isConjureApplication)
import ApplicationStore from "ApplicationStore" /* 2171 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5423 */;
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
