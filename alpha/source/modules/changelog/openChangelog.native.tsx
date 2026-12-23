// Module ID: 20687
// Function ID: 20688
// Name: openChangelog
// Dependencies: [5301, 5543, 5973, 18172, 2128, 2]
// Exports: openChangelog

// Module 20687 (openChangelog)
import asyncRequire from "asyncRequire" /* 2128 */;
import ChangelogConstants from "ChangelogConstants" /* 5301 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5543 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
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
    obj2.pushLazy(asyncRequire(18172, dependencyMap.paths), {}, CHANGELOG_MODAL_KEY);
  }
}
