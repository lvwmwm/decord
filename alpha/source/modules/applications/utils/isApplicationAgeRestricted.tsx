// Module ID: 11363
// Function ID: 11364
// Name: isApplicationAgeRestricted
// Dependencies: [2173, 6922, 2]
// Exports: default

// Module 11363 (isApplicationAgeRestricted)
import utils from "utils" /* 6922 */;
import ApplicationStore from "ApplicationStore" /* 2173 */;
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
