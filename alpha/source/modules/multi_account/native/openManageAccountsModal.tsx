// Module ID: 18799
// Function ID: 18800
// Name: openManageAccountsModal
// Dependencies: [13210, 5645, 5783, 18800, 2124, 2]
// Exports: default

// Module 18799 (openManageAccountsModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5783 */;
import Constants from "Constants" /* 13210 */;
import size from "module_2" /* 2 */;

const SWITCH_ACCOUNTS_MODAL_KEY = Constants.SWITCH_ACCOUNTS_MODAL_KEY;
const result = size.fileFinishedImporting("modules/multi_account/native/openManageAccountsModal.tsx");

export default function openManageAccountsModal(initialRouteName) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  const obj3 = { initialRouteName };
  obj2.pushLazy(asyncRequire(18800, dependencyMap.paths), obj3, SWITCH_ACCOUNTS_MODAL_KEY);
};
