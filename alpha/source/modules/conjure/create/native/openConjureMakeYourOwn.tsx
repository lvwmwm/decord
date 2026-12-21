// Module ID: 12753
// Function ID: 12754
// Name: openConjureMakeYourOwn
// Dependencies: [12754, 11149, 11150, 2]
// Exports: default

// Module 12753 (openConjureMakeYourOwn)
import openConjureProject from "openConjureProject" /* 11149 */;
import conjureMakeYourOwnServerIdDefault from "conjureMakeYourOwnServerId" /* 12754 */;
import size from "module_2" /* 2 */;

let tmp;
const openConjureHomeScreenDefault = tmp(11150);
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
