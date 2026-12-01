// Module ID: 19700
// Function ID: 19701
// Name: openChangelog
// Dependencies: [4946, 5220, 6131, 17180, 2121, 2]
// Exports: openChangelog

// Module 19700 (openChangelog)
import asyncRequire from "asyncRequire" /* 2121 */;
import ChangelogConstants from "ChangelogConstants" /* 4946 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5220 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 6131 */;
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
    obj2.pushLazy(asyncRequire(17180, dependencyMap.paths), {}, CHANGELOG_MODAL_KEY);
  }
}
