// Module ID: 12878
// Function ID: 12879
// Name: openConjureMakeYourOwn
// Dependencies: [12879, 11268, 11269, 2]
// Exports: default

// Module 12878 (openConjureMakeYourOwn)
import openConjureProject from "openConjureProject" /* 11268 */;
import conjureMakeYourOwnServerIdDefault from "conjureMakeYourOwnServerId" /* 12879 */;
import size from "module_2" /* 2 */;

let tmp;
const openConjureHomeScreenDefault = tmp(11269);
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
