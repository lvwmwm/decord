// Module ID: 12972
// Function ID: 12973
// Name: openConjureMakeYourOwn
// Dependencies: [12973, 11287, 11043, 2]
// Exports: default

// Module 12972 (openConjureMakeYourOwn)
import openConjureProject from "openConjureProject" /* 11287 */;
import conjureMakeYourOwnServerIdDefault from "conjureMakeYourOwnServerId" /* 12973 */;
import size from "module_2" /* 2 */;

let tmp;
const openConjureHomeScreenDefault = tmp(11043);
const result = size.fileFinishedImporting("modules/conjure/create/native/openConjureMakeYourOwn.tsx");

export default function openConjureMakeYourOwn(arg0) {
  const tmp3 = conjureMakeYourOwnServerIdDefault(arg0);
  if (null != tmp3) {
    const obj = openConjureProject;
    obj.openConjureProject(tmp3, undefined, { navigationReplace: false });
  } else {
    openConjureHomeScreenDefault();
  }
};
