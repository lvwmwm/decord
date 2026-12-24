// Module ID: 11211
// Function ID: 11212
// Name: isApplicationAgeRestricted
// Dependencies: [2174, 7000, 2]
// Exports: default

// Module 11211 (isApplicationAgeRestricted)
import utils from "utils" /* 7000 */;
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
