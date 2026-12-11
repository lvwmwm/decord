// Module ID: 18693
// Function ID: 18694
// Name: openManageAccountsModal
// Dependencies: [13390, 5668, 5806, 18694, 2125, 2]
// Exports: default

// Module 18693 (openManageAccountsModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5806 */;
import Constants from "Constants" /* 13390 */;
import size from "module_2" /* 2 */;

const SWITCH_ACCOUNTS_MODAL_KEY = Constants.SWITCH_ACCOUNTS_MODAL_KEY;
const result = size.fileFinishedImporting("modules/multi_account/native/openManageAccountsModal.tsx");

export default function openManageAccountsModal(initialRouteName) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  const obj3 = { initialRouteName };
  obj2.pushLazy(asyncRequire(18694, dependencyMap.paths), obj3, SWITCH_ACCOUNTS_MODAL_KEY);
};
