// Module ID: 12190
// Function ID: 12191
// Name: openConjureMakeYourOwn
// Dependencies: [12191, 12192, 10675, 2]
// Exports: default

// Module 12190 (openConjureMakeYourOwn)
import conjureMakeYourOwnServerIdDefault from "conjureMakeYourOwnServerId" /* 12191 */;
import openConjureProject from "openConjureProject" /* 12192 */;
import size from "module_2" /* 2 */;

let tmp;
const openConjureHomeScreenDefault = tmp(10675);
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
