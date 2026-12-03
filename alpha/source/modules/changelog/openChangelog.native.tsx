// Module ID: 20246
// Function ID: 20247
// Name: openChangelog
// Dependencies: [5056, 5330, 5719, 17405, 2123, 2]
// Exports: openChangelog

// Module 20246 (openChangelog)
import asyncRequire from "asyncRequire" /* 2123 */;
import ChangelogConstants from "ChangelogConstants" /* 5056 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5330 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5719 */;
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
    obj2.pushLazy(asyncRequire(17405, dependencyMap.paths), {}, CHANGELOG_MODAL_KEY);
  }
}
