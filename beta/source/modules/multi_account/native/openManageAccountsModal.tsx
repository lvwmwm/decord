// Module ID: 18609
// Function ID: 18610
// Name: openManageAccountsModal
// Dependencies: [13315, 5619, 5757, 18610, 2124, 2]
// Exports: default

// Module 18609 (openManageAccountsModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5757 */;
import Constants from "Constants" /* 13315 */;
import size from "module_2" /* 2 */;

const SWITCH_ACCOUNTS_MODAL_KEY = Constants.SWITCH_ACCOUNTS_MODAL_KEY;
const result = size.fileFinishedImporting("modules/multi_account/native/openManageAccountsModal.tsx");

export default function openManageAccountsModal(initialRouteName) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  const obj3 = { initialRouteName };
  obj2.pushLazy(asyncRequire(18610, dependencyMap.paths), obj3, SWITCH_ACCOUNTS_MODAL_KEY);
};
