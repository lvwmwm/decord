// Module ID: 20091
// Function ID: 20092
// Name: openChangelog
// Dependencies: [5088, 5362, 5754, 17548, 2124, 2]
// Exports: openChangelog

// Module 20091 (openChangelog)
import asyncRequire from "asyncRequire" /* 2124 */;
import ChangelogConstants from "ChangelogConstants" /* 5088 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5362 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5754 */;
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
    obj2.pushLazy(asyncRequire(17548, dependencyMap.paths), {}, CHANGELOG_MODAL_KEY);
  }
}
