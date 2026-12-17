// Module ID: 18909
// Function ID: 18910
// Name: openManageAccountsModal
// Dependencies: [13578, 5755, 5894, 18910, 2127, 2]
// Exports: default

// Module 18909 (openManageAccountsModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5894 */;
import Constants from "Constants" /* 13578 */;
import size from "module_2" /* 2 */;

const SWITCH_ACCOUNTS_MODAL_KEY = Constants.SWITCH_ACCOUNTS_MODAL_KEY;
const result = size.fileFinishedImporting("modules/multi_account/native/openManageAccountsModal.tsx");

export default function openManageAccountsModal(initialRouteName) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  const obj3 = { initialRouteName };
  obj2.pushLazy(asyncRequire(18910, dependencyMap.paths), obj3, SWITCH_ACCOUNTS_MODAL_KEY);
};
