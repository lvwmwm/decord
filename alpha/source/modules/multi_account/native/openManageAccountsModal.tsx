// Module ID: 19271
// Function ID: 19272
// Name: openManageAccountsModal
// Dependencies: [13933, 5835, 5974, 19272, 2128, 2]
// Exports: default

// Module 19271 (openManageAccountsModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import Constants from "Constants" /* 13933 */;
import size from "module_2" /* 2 */;

const SWITCH_ACCOUNTS_MODAL_KEY = Constants.SWITCH_ACCOUNTS_MODAL_KEY;
const result = size.fileFinishedImporting("modules/multi_account/native/openManageAccountsModal.tsx");

export default function openManageAccountsModal(initialRouteName) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  const obj3 = { initialRouteName };
  obj2.pushLazy(asyncRequire(19272, dependencyMap.paths), obj3, SWITCH_ACCOUNTS_MODAL_KEY);
};
