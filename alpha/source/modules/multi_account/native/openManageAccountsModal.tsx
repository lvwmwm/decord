// Module ID: 18567
// Function ID: 18568
// Name: openManageAccountsModal
// Dependencies: [13269, 5616, 5754, 18568, 2124, 2]
// Exports: default

// Module 18567 (openManageAccountsModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5754 */;
import Constants from "Constants" /* 13269 */;
import size from "module_2" /* 2 */;

const SWITCH_ACCOUNTS_MODAL_KEY = Constants.SWITCH_ACCOUNTS_MODAL_KEY;
const result = size.fileFinishedImporting("modules/multi_account/native/openManageAccountsModal.tsx");

export default function openManageAccountsModal(initialRouteName) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  const obj3 = { initialRouteName };
  obj2.pushLazy(asyncRequire(18568, dependencyMap.paths), obj3, SWITCH_ACCOUNTS_MODAL_KEY);
};
