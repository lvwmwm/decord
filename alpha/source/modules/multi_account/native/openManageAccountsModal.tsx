// Module ID: 18731
// Function ID: 18732
// Name: openManageAccountsModal
// Dependencies: [13142, 5581, 5719, 18732, 2123, 2]
// Exports: default

// Module 18731 (openManageAccountsModal)
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5719 */;
import Constants from "Constants" /* 13142 */;
import size from "module_2" /* 2 */;

const SWITCH_ACCOUNTS_MODAL_KEY = Constants.SWITCH_ACCOUNTS_MODAL_KEY;
const result = size.fileFinishedImporting("modules/multi_account/native/openManageAccountsModal.tsx");

export default function openManageAccountsModal(initialRouteName) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  const obj3 = { initialRouteName };
  obj2.pushLazy(asyncRequire(18732, dependencyMap.paths), obj3, SWITCH_ACCOUNTS_MODAL_KEY);
};
