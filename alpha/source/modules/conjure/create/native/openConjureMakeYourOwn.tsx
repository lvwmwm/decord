// Module ID: 12870
// Function ID: 12871
// Name: openConjureMakeYourOwn
// Dependencies: [12871, 11265, 11266, 2]
// Exports: default

// Module 12870 (openConjureMakeYourOwn)
import openConjureProject from "openConjureProject" /* 11265 */;
import conjureMakeYourOwnServerIdDefault from "conjureMakeYourOwnServerId" /* 12871 */;
import size from "module_2" /* 2 */;

let tmp;
const openConjureHomeScreenDefault = tmp(11266);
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
