// Module ID: 19170
// Function ID: 19171
// Name: openManageAccountsModal
// Dependencies: [13835, 5832, 5971, 19171, 2128, 2]
// Exports: default

// Module 19170 (openManageAccountsModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5971 */;
import Constants from "Constants" /* 13835 */;
import size from "module_2" /* 2 */;

const SWITCH_ACCOUNTS_MODAL_KEY = Constants.SWITCH_ACCOUNTS_MODAL_KEY;
const result = size.fileFinishedImporting("modules/multi_account/native/openManageAccountsModal.tsx");

export default function openManageAccountsModal(initialRouteName) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  const obj3 = { initialRouteName };
  obj2.pushLazy(asyncRequire(19171, dependencyMap.paths), obj3, SWITCH_ACCOUNTS_MODAL_KEY);
};
