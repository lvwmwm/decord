// Module ID: 20139
// Function ID: 20140
// Name: openChangelog
// Dependencies: [5090, 5364, 5757, 17598, 2124, 2]
// Exports: openChangelog

// Module 20139 (openChangelog)
import asyncRequire from "asyncRequire" /* 2124 */;
import ChangelogConstants from "ChangelogConstants" /* 5090 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5364 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5757 */;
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
    obj2.pushLazy(asyncRequire(17598, dependencyMap.paths), {}, CHANGELOG_MODAL_KEY);
  }
}
