// Module ID: 13722
// Function ID: 13723
// Name: NUFActionCreators
// Dependencies: [5, 13694, 7475, 1389, 13723, 1071, 7351, 572, 5809, 13724, 2125, 13807, 13810, 13811, 1091, 13697, 13701, 2]
// Exports: closeDiscoverabilityModal, nextOnboardingStep, openDiscoverabilityModal, previousOnboardingStep, startContactSyncForDiscoverability, startOnboarding, toggleDiscoverabilityForUser, transitionToHubEmailConnectionModal, transitionToNUFGuildTemplatesModal

// Module 13722 (NUFActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import CreateGuildConstants from "CreateGuildConstants" /* 7351 */;
import ContactSyncUtils from "ContactSyncUtils" /* 13697 */;
import ContactSyncActionCreatorsDefault from "ContactSyncActionCreators" /* 13701 */;
import NUFConstants from "NUFConstants" /* 13723 */;
import HubEmailConnectionModalActionCreatorsDefault from "HubEmailConnectionModalActionCreators" /* 13807 */;
import nuf_NUFActionCreators from "nuf/NUFActionCreators" /* 13810 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ContactSyncModalStore from "ContactSyncModalStore" /* 13694 */;
import ConnectedAccountsStore from "ConnectedAccountsStore" /* 7475 */;
import UserStore from "UserStore" /* 1389 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let localAccount, name;

let closure_4;
let hasOwnProperty;
let metroImportDefault;
let metroRequire;
let modalConfig = function _startContactSyncForDiscoverability() {
  let constants;
  let obj = _asyncToGenerator(async function(arg0, value) {
    let closure_0;
    let obj2;
    let obj5;
    name = arg0;
    if (c3 === 2) {
      c3 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        c3 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_1 = tmp3;
            currentUser = currentUser.getCurrentUser();
            let phone;
            if (currentUser != null) {
              phone = currentUser.phone;
            }
            localAccount = localAccount.getLocalAccount(constants.CONTACTS);
            ContactSyncUtils;
            if (null == phone) {
              const _Error = Error;
              const self = this;
              const self2 = this;
              const error = new Error("Cannot start contact sync without a phone number");
              throw error;
            } else {
              metroRequire(name);
              const obj6 = { enabled: tmp14, name };
              c2 = 1;
              c3 = 1;
              const obj7 = { value: obj5.updateContactSyncEnabled(obj6), done: false };
              obj5 = ContactSyncActionCreatorsDefault;
              return obj7;
            }
          }
        } else if (1 === c2) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj8 = { value, done: true };
            return obj8;
          } else {
            c2 = 2;
            c3 = 1;
            const obj9 = { value: obj2.uploadContacts("[]", true), done: false };
            obj2 = closure_129_0(closure_129_2[15]);
            return obj9;
          }
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          c3 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp22) {
        c3 = 3;
        throw tmp22;
      }
    }
  });
  return obj(...arguments);
};
({ setAllowEmail: closure_4, setAllowSync: hasOwnProperty, setName: metroRequire, useContactSyncModalStore: metroImportDefault } = ContactSyncModalStore);
let closure_10 = NUFConstants.NUF_DISCOVERABILITY_MODAL_KEY;
const PlatformTypes = Constants.PlatformTypes;
let closure_12 = CreateGuildConstants.IN_APP_GUILD_TEMPLATES_MODAL_KEY;
let result = size.fileFinishedImporting("modules/nuf/native/NUFActionCreators.tsx");

export function startOnboarding() {
  const obj = DispatcherDefault;
  obj.dispatch({ type: "ONBOARDING_START" });
}
export function nextOnboardingStep(skip) {
  let flag = skip.skip;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = skip.skipAttempt;
  if (flag2 === undefined) {
    flag2 = false;
  }
  const obj = DispatcherDefault;
  obj.dispatch({ type: "ONBOARDING_STEP", skip: flag, skipAttempt: flag2 });
}
export function previousOnboardingStep() {
  const obj = DispatcherDefault;
  obj.dispatch({ type: "ONBOARDING_STEP", back: true });
}
export function transitionToNUFGuildTemplatesModal(SLIDE_IN) {
  let paths;
  let closure_0 = SLIDE_IN;
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(_asyncToGenerator(async () => {
    let c3;
    let closure_1;
    let value = tmp;
    await value(c2[10])(c2[9], c2.paths);
    value = arg1.default;
    modalConfig = { animation: closure_129_0 };
    value.modalConfig = modalConfig;
    return value;
  }), {}, closure_12);
}
export function transitionToHubEmailConnectionModal(SLIDE_IN, arg1) {
  let flag = arg1;
  if (arg1 === undefined) {
    flag = false;
  }
  let obj = HubEmailConnectionModalActionCreatorsDefault;
  let obj2 = {
    onCloseExtra(arg0) {
      const tmp = arg0;
      if (tmp) {
        const obj2 = nuf_NUFActionCreators;
        const result = obj2.setNewUserFlowCompleted();
      } else {
        const obj = DispatcherDefault;
        obj.dispatch({ type: "ONBOARDING_STEP" });
      }
    },
    displayStudentPrompt: flag
  };
  obj.open(obj2, SLIDE_IN);
}
export function openDiscoverabilityModal() {
  let paths;
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(_asyncToGenerator(async () => {
    let c2;
    let c3;
    let closure_1;
    await require("asyncRequire")(paths[13], paths.paths);
    const value = arg1.default;
    modalConfig = { animation: closure_129_0(closure_129_2[14]).ModalAnimation.SLIDE_IN_OUT };
    value.modalConfig = modalConfig;
    return value;
  }), {}, closure_10);
}
export function closeDiscoverabilityModal(skip) {
  const obj = ModalActionCreatorsDefault;
  obj.popWithKey(closure_10);
  const obj2 = DispatcherDefault;
  const obj3 = { type: "ONBOARDING_STEP", skip };
  obj2.dispatch(obj3);
}
export function startContactSyncForDiscoverability() {
  return obj(...arguments);
}
export function toggleDiscoverabilityForUser() {
  const currentUser = UserStore.getCurrentUser();
  let phone;
  if (currentUser != null) {
    phone = currentUser.phone;
  }
  metroImportDefault = metroImportDefault.getState();
  if (null != phone) {
    hasOwnProperty(!(metroImportDefault.allowPhone || metroImportDefault.allowEmail));
  } else {
    hasOwnProperty(false);
    if (!(metroImportDefault.allowPhone || metroImportDefault.allowEmail)) {
      React3(true);
    }
  }
}
