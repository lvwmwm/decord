// Module ID: 12122
// Function ID: 12123
// Name: openConjureMakeYourOwn
// Dependencies: [12123, 12124, 10607, 2]
// Exports: default

// Module 12122 (openConjureMakeYourOwn)
import conjureMakeYourOwnServerIdDefault from "conjureMakeYourOwnServerId" /* 12123 */;
import openConjureProject from "openConjureProject" /* 12124 */;
import size from "module_2" /* 2 */;

let tmp;
const openConjureHomeScreenDefault = tmp(10607);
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
