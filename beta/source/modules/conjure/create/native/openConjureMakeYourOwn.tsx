// Module ID: 12280
// Function ID: 12281
// Name: openConjureMakeYourOwn
// Dependencies: [12281, 12282, 10763, 2]
// Exports: default

// Module 12280 (openConjureMakeYourOwn)
import conjureMakeYourOwnServerIdDefault from "conjureMakeYourOwnServerId" /* 12281 */;
import openConjureProject from "openConjureProject" /* 12282 */;
import size from "module_2" /* 2 */;

let tmp;
const openConjureHomeScreenDefault = tmp(10763);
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
