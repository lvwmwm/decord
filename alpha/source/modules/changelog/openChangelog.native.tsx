// Module ID: 20258
// Function ID: 20259
// Name: openChangelog
// Dependencies: [5140, 5413, 5806, 17678, 2125, 2]
// Exports: openChangelog

// Module 20258 (openChangelog)
import asyncRequire from "asyncRequire" /* 2125 */;
import ChangelogConstants from "ChangelogConstants" /* 5140 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5413 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5806 */;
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
    obj2.pushLazy(asyncRequire(17678, dependencyMap.paths), {}, CHANGELOG_MODAL_KEY);
  }
}
