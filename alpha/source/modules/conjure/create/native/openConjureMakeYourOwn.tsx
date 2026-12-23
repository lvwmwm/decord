// Module ID: 12868
// Function ID: 12869
// Name: openConjureMakeYourOwn
// Dependencies: [12869, 11263, 11264, 2]
// Exports: default

// Module 12868 (openConjureMakeYourOwn)
import openConjureProject from "openConjureProject" /* 11263 */;
import conjureMakeYourOwnServerIdDefault from "conjureMakeYourOwnServerId" /* 12869 */;
import size from "module_2" /* 2 */;

let tmp;
const openConjureHomeScreenDefault = tmp(11264);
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
