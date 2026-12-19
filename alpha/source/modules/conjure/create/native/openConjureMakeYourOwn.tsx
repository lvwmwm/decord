// Module ID: 12707
// Function ID: 12708
// Name: openConjureMakeYourOwn
// Dependencies: [12708, 11106, 11107, 2]
// Exports: default

// Module 12707 (openConjureMakeYourOwn)
import openConjureProject from "openConjureProject" /* 11106 */;
import conjureMakeYourOwnServerIdDefault from "conjureMakeYourOwnServerId" /* 12708 */;
import size from "module_2" /* 2 */;

let tmp;
const openConjureHomeScreenDefault = tmp(11107);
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
