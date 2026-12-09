// Module ID: 20130
// Function ID: 20131
// Name: openChangelog
// Dependencies: [5088, 5362, 5755, 17596, 2124, 2]
// Exports: openChangelog

// Module 20130 (openChangelog)
import asyncRequire from "asyncRequire" /* 2124 */;
import ChangelogConstants from "ChangelogConstants" /* 5088 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5362 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5755 */;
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
    obj2.pushLazy(asyncRequire(17596, dependencyMap.paths), {}, CHANGELOG_MODAL_KEY);
  }
}
