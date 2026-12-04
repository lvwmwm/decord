// Module ID: 12189
// Function ID: 12190
// Name: openConjureMakeYourOwn
// Dependencies: [12190, 12191, 10674, 2]
// Exports: default

// Module 12189 (openConjureMakeYourOwn)
import conjureMakeYourOwnServerIdDefault from "conjureMakeYourOwnServerId" /* 12190 */;
import openConjureProject from "openConjureProject" /* 12191 */;
import size from "module_2" /* 2 */;

let tmp;
const openConjureHomeScreenDefault = tmp(10674);
const result = size.fileFinishedImporting("modules/conjure/create/native/openConjureMakeYourOwn.tsx");

export default function openConjureMakeYourOwn(arg0) {
  const tmp3 = conjureMakeYourOwnServerIdDefault(arg0);
  if (null != tmp3) {
    const obj = openConjureProject;
    obj.openConjureProject(tmp3);
  } else {
    openConjureHomeScreenDefault();
  }
};
