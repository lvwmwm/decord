// Module ID: 19052
// Function ID: 19053
// Name: openManageAccountsModal
// Dependencies: [13718, 5736, 5875, 19053, 2127, 2]
// Exports: default

// Module 19052 (openManageAccountsModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5875 */;
import Constants from "Constants" /* 13718 */;
import size from "module_2" /* 2 */;

const SWITCH_ACCOUNTS_MODAL_KEY = Constants.SWITCH_ACCOUNTS_MODAL_KEY;
const result = size.fileFinishedImporting("modules/multi_account/native/openManageAccountsModal.tsx");

export default function openManageAccountsModal(initialRouteName) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  const obj3 = { initialRouteName };
  obj2.pushLazy(asyncRequire(19053, dependencyMap.paths), obj3, SWITCH_ACCOUNTS_MODAL_KEY);
};
