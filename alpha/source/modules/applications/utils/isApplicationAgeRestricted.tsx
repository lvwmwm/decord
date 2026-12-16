// Module ID: 11351
// Function ID: 11352
// Name: isApplicationAgeRestricted
// Dependencies: [2172, 6907, 2]
// Exports: default

// Module 11351 (isApplicationAgeRestricted)
import utils from "utils" /* 6907 */;
import ApplicationStore from "ApplicationStore" /* 2172 */;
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
