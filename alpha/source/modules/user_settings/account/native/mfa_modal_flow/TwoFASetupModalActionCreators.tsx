// Module ID: 17250
// Function ID: 17251
// Name: TwoFASetupModalActionCreators
// Dependencies: [5971, 17251, 2128, 2]

// Module 17250 (TwoFASetupModalActionCreators)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5971 */;
import size from "module_2" /* 2 */;

const TWO_FA_SETUP_MODAL_KEY = "TWO_FA_SETUP_MODAL_KEY";
let obj = {
  open(initialRouteName) {
    const obj = ModalActionCreatorsDefault;
    const obj2 = { initialRouteName };
    obj.pushLazy(asyncRequire(17251, dependencyMap.paths), obj2, TWO_FA_SETUP_MODAL_KEY);
  },
  close() {
    const obj = ModalActionCreatorsDefault;
    obj.popWithKey(TWO_FA_SETUP_MODAL_KEY);
  }
};
const result = size.fileFinishedImporting("modules/user_settings/account/native/mfa_modal_flow/TwoFASetupModalActionCreators.tsx");

export default obj;
