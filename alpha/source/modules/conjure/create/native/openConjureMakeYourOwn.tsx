// Module ID: 12278
// Function ID: 12279
// Name: openConjureMakeYourOwn
// Dependencies: [12279, 12280, 10761, 2]
// Exports: default

// Module 12278 (openConjureMakeYourOwn)
import conjureMakeYourOwnServerIdDefault from "conjureMakeYourOwnServerId" /* 12279 */;
import openConjureProject from "openConjureProject" /* 12280 */;
import size from "module_2" /* 2 */;

let tmp;
const openConjureHomeScreenDefault = tmp(10761);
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
