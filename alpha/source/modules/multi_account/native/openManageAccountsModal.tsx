// Module ID: 18987
// Function ID: 18988
// Name: openManageAccountsModal
// Dependencies: [13601, 5764, 5903, 18988, 2127, 2]
// Exports: default

// Module 18987 (openManageAccountsModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5903 */;
import Constants from "Constants" /* 13601 */;
import size from "module_2" /* 2 */;

const SWITCH_ACCOUNTS_MODAL_KEY = Constants.SWITCH_ACCOUNTS_MODAL_KEY;
const result = size.fileFinishedImporting("modules/multi_account/native/openManageAccountsModal.tsx");

export default function openManageAccountsModal(initialRouteName) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  const obj3 = { initialRouteName };
  obj2.pushLazy(asyncRequire(18988, dependencyMap.paths), obj3, SWITCH_ACCOUNTS_MODAL_KEY);
};
