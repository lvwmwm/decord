// Module ID: 18648
// Function ID: 18649
// Name: openManageAccountsModal
// Dependencies: [13347, 5634, 5772, 18649, 2125, 2]
// Exports: default

// Module 18648 (openManageAccountsModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5772 */;
import Constants from "Constants" /* 13347 */;
import size from "module_2" /* 2 */;

const SWITCH_ACCOUNTS_MODAL_KEY = Constants.SWITCH_ACCOUNTS_MODAL_KEY;
const result = size.fileFinishedImporting("modules/multi_account/native/openManageAccountsModal.tsx");

export default function openManageAccountsModal(initialRouteName) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  const obj3 = { initialRouteName };
  obj2.pushLazy(asyncRequire(18649, dependencyMap.paths), obj3, SWITCH_ACCOUNTS_MODAL_KEY);
};
