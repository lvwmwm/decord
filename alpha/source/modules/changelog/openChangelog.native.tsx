// Module ID: 20600
// Function ID: 20601
// Name: openChangelog
// Dependencies: [5230, 5472, 5903, 17990, 2127, 2]
// Exports: openChangelog

// Module 20600 (openChangelog)
import asyncRequire from "asyncRequire" /* 2127 */;
import ChangelogConstants from "ChangelogConstants" /* 5230 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5472 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5903 */;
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
    obj2.pushLazy(asyncRequire(17990, dependencyMap.paths), {}, CHANGELOG_MODAL_KEY);
  }
}
