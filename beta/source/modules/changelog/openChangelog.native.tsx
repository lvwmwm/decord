// Module ID: 20684
// Function ID: 20685
// Name: openChangelog
// Dependencies: [5299, 5541, 5971, 18170, 2128, 2]
// Exports: openChangelog

// Module 20684 (openChangelog)
import asyncRequire from "asyncRequire" /* 2128 */;
import ChangelogConstants from "ChangelogConstants" /* 5299 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5541 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5971 */;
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
    obj2.pushLazy(asyncRequire(18170, dependencyMap.paths), {}, CHANGELOG_MODAL_KEY);
  }
}
