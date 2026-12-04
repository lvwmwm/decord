// Module ID: 18797
// Function ID: 18798
// Name: openManageAccountsModal
// Dependencies: [13209, 5645, 5783, 18798, 2124, 2]
// Exports: default

// Module 18797 (openManageAccountsModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5783 */;
import Constants from "Constants" /* 13209 */;
import size from "module_2" /* 2 */;

const SWITCH_ACCOUNTS_MODAL_KEY = Constants.SWITCH_ACCOUNTS_MODAL_KEY;
const result = size.fileFinishedImporting("modules/multi_account/native/openManageAccountsModal.tsx");

export default function openManageAccountsModal(initialRouteName) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  const obj3 = { initialRouteName };
  obj2.pushLazy(asyncRequire(18798, dependencyMap.paths), obj3, SWITCH_ACCOUNTS_MODAL_KEY);
};
