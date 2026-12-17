// Module ID: 20516
// Function ID: 20517
// Name: openChangelog
// Dependencies: [5218, 5487, 5894, 17872, 2127, 2]
// Exports: openChangelog

// Module 20516 (openChangelog)
import asyncRequire from "asyncRequire" /* 2127 */;
import ChangelogConstants from "ChangelogConstants" /* 5218 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5487 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5894 */;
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
    obj2.pushLazy(asyncRequire(17872, dependencyMap.paths), {}, CHANGELOG_MODAL_KEY);
  }
}
