// Module ID: 11213
// Function ID: 11214
// Name: isApplicationAgeRestricted
// Dependencies: [2174, 7002, 2]
// Exports: default

// Module 11213 (isApplicationAgeRestricted)
import utils from "utils" /* 7002 */;
import ApplicationStore from "ApplicationStore" /* 2174 */;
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
