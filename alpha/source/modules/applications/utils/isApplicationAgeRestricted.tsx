// Module ID: 11205
// Function ID: 11206
// Name: isApplicationAgeRestricted
// Dependencies: [2171, 6797, 2]
// Exports: default

// Module 11205 (isApplicationAgeRestricted)
import utils from "utils" /* 6797 */;
import ApplicationStore from "ApplicationStore" /* 2171 */;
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
