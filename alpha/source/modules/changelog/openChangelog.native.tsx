// Module ID: 20344
// Function ID: 20345
// Name: openChangelog
// Dependencies: [5146, 5415, 5809, 17738, 2125, 2]
// Exports: openChangelog

// Module 20344 (openChangelog)
import asyncRequire from "asyncRequire" /* 2125 */;
import ChangelogConstants from "ChangelogConstants" /* 5146 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5415 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import size from "module_2" /* 2 */;

const CHANGELOG_MODAL_KEY = ChangelogConstants.CHANGELOG_MODAL_KEY;
const result = size.fileFinishedImporting("modules/changelog/openChangelog.native.tsx");

export function openChangelog() {
  let flag = arg0;
  if (arg0 === undefined) {
    flag = false;
  }
  let isModalOpenResult = !flag;
  if (isModalOpenResult) {
    const obj = NavigationRouteUtils;
    isModalOpenResult = obj.isModalOpen();
  }
  if (!isModalOpenResult) {
    const obj2 = ModalActionCreatorsDefault;
    obj2.pushLazy(asyncRequire(17738, dependencyMap.paths), {}, CHANGELOG_MODAL_KEY);
  }
}
