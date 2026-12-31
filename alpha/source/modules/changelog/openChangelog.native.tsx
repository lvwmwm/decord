// Module ID: 20764
// Function ID: 20765
// Name: openChangelog
// Dependencies: [5301, 5543, 5974, 18287, 2128, 2]
// Exports: openChangelog

// Module 20764 (openChangelog)
import asyncRequire from "asyncRequire" /* 2128 */;
import ChangelogConstants from "ChangelogConstants" /* 5301 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5543 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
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
    obj2.pushLazy(asyncRequire(18287, dependencyMap.paths), {}, CHANGELOG_MODAL_KEY);
  }
}
