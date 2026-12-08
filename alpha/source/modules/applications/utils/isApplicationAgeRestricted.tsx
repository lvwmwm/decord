// Module ID: 11186
// Function ID: 11187
// Name: isApplicationAgeRestricted
// Dependencies: [2170, 6783, 2]
// Exports: default

// Module 11186 (isApplicationAgeRestricted)
import utils from "utils" /* 6783 */;
import ApplicationStore from "ApplicationStore" /* 2170 */;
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
