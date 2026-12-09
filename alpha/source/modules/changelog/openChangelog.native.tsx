// Module ID: 20210
// Function ID: 20211
// Name: openChangelog
// Dependencies: [5106, 5379, 5772, 17633, 2125, 2]
// Exports: openChangelog

// Module 20210 (openChangelog)
import asyncRequire from "asyncRequire" /* 2125 */;
import ChangelogConstants from "ChangelogConstants" /* 5106 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5379 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5772 */;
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
    obj2.pushLazy(asyncRequire(17633, dependencyMap.paths), {}, CHANGELOG_MODAL_KEY);
  }
}
