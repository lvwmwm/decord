// Module ID: 11021
// Function ID: 11022
// Name: isApplicationAgeRestricted
// Dependencies: [2168, 6740, 2]
// Exports: default

// Module 11021 (isApplicationAgeRestricted)
import utils from "utils" /* 6740 */;
import ApplicationStore from "ApplicationStore" /* 2168 */;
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
