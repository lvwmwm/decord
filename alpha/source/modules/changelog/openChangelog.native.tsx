// Module ID: 20482
// Function ID: 20483
// Name: openChangelog
// Dependencies: [5213, 5481, 5878, 17833, 2126, 2]
// Exports: openChangelog

// Module 20482 (openChangelog)
import asyncRequire from "asyncRequire" /* 2126 */;
import ChangelogConstants from "ChangelogConstants" /* 5213 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5481 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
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
    obj2.pushLazy(asyncRequire(17833, dependencyMap.paths), {}, CHANGELOG_MODAL_KEY);
  }
}
