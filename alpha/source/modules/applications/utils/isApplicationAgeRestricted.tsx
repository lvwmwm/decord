// Module ID: 10086
// Function ID: 10087
// Name: isApplicationAgeRestricted
// Dependencies: [2166, 5673, 2]
// Exports: default

// Module 10086 (isApplicationAgeRestricted)
import utils from "utils" /* 5673 */;
import ApplicationStore from "ApplicationStore" /* 2166 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/applications/utils/isApplicationAgeRestricted.tsx");

export default function isApplicationAgeRestricted(arg0) {
  const application = ApplicationStore.getApplication(arg0);
  let prop;
  const isAgeRestrictedContentClassification = utils.isAgeRestrictedContentClassification;
  utils;
  if (application != null) {
    prop = application.contentClassification;
  }
  return isAgeRestrictedContentClassification(prop);
};
