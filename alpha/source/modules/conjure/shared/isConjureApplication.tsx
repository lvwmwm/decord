// Module ID: 11059
// Function ID: 11060
// Name: isConjureApplication
// Dependencies: [2173, 5453, 2]
// Exports: default

// Module 11059 (isConjureApplication)
import ApplicationStore from "ApplicationStore" /* 2173 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5453 */;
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
