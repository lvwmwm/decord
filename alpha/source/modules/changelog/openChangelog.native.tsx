// Module ID: 20322
// Function ID: 20323
// Name: openChangelog
// Dependencies: [5120, 5394, 5783, 17470, 2124, 2]
// Exports: openChangelog

// Module 20322 (openChangelog)
import asyncRequire from "asyncRequire" /* 2124 */;
import ChangelogConstants from "ChangelogConstants" /* 5120 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5394 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5783 */;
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
    obj2.pushLazy(asyncRequire(17470, dependencyMap.paths), {}, CHANGELOG_MODAL_KEY);
  }
}
