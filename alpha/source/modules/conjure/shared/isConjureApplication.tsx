// Module ID: 12064
// Function ID: 12065
// Name: isConjureApplication
// Dependencies: [2169, 5402, 2]
// Exports: default

// Module 12064 (isConjureApplication)
import ApplicationStore from "ApplicationStore" /* 2169 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5402 */;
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
