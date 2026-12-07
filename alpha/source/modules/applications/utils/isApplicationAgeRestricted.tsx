// Module ID: 11176
// Function ID: 11177
// Name: isApplicationAgeRestricted
// Dependencies: [2170, 6780, 2]
// Exports: default

// Module 11176 (isApplicationAgeRestricted)
import utils from "utils" /* 6780 */;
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
