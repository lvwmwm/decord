// Module ID: 12880
// Function ID: 12881
// Name: openConjureMakeYourOwn
// Dependencies: [12881, 11269, 11270, 2]
// Exports: default

// Module 12880 (openConjureMakeYourOwn)
import openConjureProject from "openConjureProject" /* 11269 */;
import conjureMakeYourOwnServerIdDefault from "conjureMakeYourOwnServerId" /* 12881 */;
import size from "module_2" /* 2 */;

let tmp;
const openConjureHomeScreenDefault = tmp(11270);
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
