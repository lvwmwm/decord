// Module ID: 20289
// Function ID: 20290
// Name: openChangelog
// Dependencies: [5144, 5417, 5809, 17699, 2125, 2]
// Exports: openChangelog

// Module 20289 (openChangelog)
import asyncRequire from "asyncRequire" /* 2125 */;
import ChangelogConstants from "ChangelogConstants" /* 5144 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5417 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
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
    obj2.pushLazy(asyncRequire(17699, dependencyMap.paths), {}, CHANGELOG_MODAL_KEY);
  }
}
