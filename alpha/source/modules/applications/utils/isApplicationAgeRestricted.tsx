// Module ID: 11089
// Function ID: 11090
// Name: isApplicationAgeRestricted
// Dependencies: [2169, 6806, 2]
// Exports: default

// Module 11089 (isApplicationAgeRestricted)
import utils from "utils" /* 6806 */;
import ApplicationStore from "ApplicationStore" /* 2169 */;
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
