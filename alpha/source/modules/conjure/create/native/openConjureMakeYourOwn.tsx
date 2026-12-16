// Module ID: 12532
// Function ID: 12533
// Name: openConjureMakeYourOwn
// Dependencies: [12533, 12534, 10941, 2]
// Exports: default

// Module 12532 (openConjureMakeYourOwn)
import conjureMakeYourOwnServerIdDefault from "conjureMakeYourOwnServerId" /* 12533 */;
import openConjureProject from "openConjureProject" /* 12534 */;
import size from "module_2" /* 2 */;

let tmp;
const openConjureHomeScreenDefault = tmp(10941);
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
