// Module ID: 20559
// Function ID: 20560
// Name: openChangelog
// Dependencies: [5202, 5444, 5875, 18050, 2127, 2]
// Exports: openChangelog

// Module 20559 (openChangelog)
import asyncRequire from "asyncRequire" /* 2127 */;
import ChangelogConstants from "ChangelogConstants" /* 5202 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5444 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5875 */;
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
    obj2.pushLazy(asyncRequire(18050, dependencyMap.paths), {}, CHANGELOG_MODAL_KEY);
  }
}
