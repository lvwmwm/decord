// Module ID: 18715
// Function ID: 18716
// Name: openManageAccountsModal
// Dependencies: [13407, 5671, 5809, 18716, 2125, 2]
// Exports: default

// Module 18715 (openManageAccountsModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import Constants from "Constants" /* 13407 */;
import size from "module_2" /* 2 */;

const SWITCH_ACCOUNTS_MODAL_KEY = Constants.SWITCH_ACCOUNTS_MODAL_KEY;
const result = size.fileFinishedImporting("modules/multi_account/native/openManageAccountsModal.tsx");

export default function openManageAccountsModal(initialRouteName) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  const obj3 = { initialRouteName };
  obj2.pushLazy(asyncRequire(18716, dependencyMap.paths), obj3, SWITCH_ACCOUNTS_MODAL_KEY);
};
