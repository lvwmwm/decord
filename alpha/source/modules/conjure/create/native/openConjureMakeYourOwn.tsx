// Module ID: 12288
// Function ID: 12289
// Name: openConjureMakeYourOwn
// Dependencies: [12289, 12290, 10771, 2]
// Exports: default

// Module 12288 (openConjureMakeYourOwn)
import conjureMakeYourOwnServerIdDefault from "conjureMakeYourOwnServerId" /* 12289 */;
import openConjureProject from "openConjureProject" /* 12290 */;
import size from "module_2" /* 2 */;

let tmp;
const openConjureHomeScreenDefault = tmp(10771);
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
