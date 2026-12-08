// Module ID: 18622
// Function ID: 18623
// Name: openManageAccountsModal
// Dependencies: [13323, 5620, 5758, 18623, 2124, 2]
// Exports: default

// Module 18622 (openManageAccountsModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5758 */;
import Constants from "Constants" /* 13323 */;
import size from "module_2" /* 2 */;

const SWITCH_ACCOUNTS_MODAL_KEY = Constants.SWITCH_ACCOUNTS_MODAL_KEY;
const result = size.fileFinishedImporting("modules/multi_account/native/openManageAccountsModal.tsx");

export default function openManageAccountsModal(initialRouteName) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  const obj3 = { initialRouteName };
  obj2.pushLazy(asyncRequire(18623, dependencyMap.paths), obj3, SWITCH_ACCOUNTS_MODAL_KEY);
};
