// Module ID: 20542
// Function ID: 20543
// Name: DeprecatedModalManager
// Dependencies: [9203, 10567, 20543, 5061, 1071, 5395, 5394, 5784, 20454, 20544, 20545, 20553, 7589, 20554, 20975, 20977, 2]

// Module 20542 (DeprecatedModalManager)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5394 */;
import RootNavigationRef from "RootNavigationRef" /* 5395 */;
import getDeprecatedModalDataDefault from "getDeprecatedModalData" /* 5784 */;
import isFullScreenVerificationModalRequiredDefault from "isFullScreenVerificationModalRequired" /* 20454 */;
import constants from "constants" /* 20544 */;
import GuildSettingsStore from "GuildSettingsStore" /* 9203 */;
import CreateInviteModalStore from "CreateInviteModalStore" /* 10567 */;
import NotificationSettingsModalStore from "NotificationSettingsModalStore" /* 20543 */;
import UserRequiredActionStore from "UserRequiredActionStore" /* 5061 */;
import Constants from "Constants" /* 1071 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7589 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

function handlePushedModal(modal) {
  const obj = RootNavigationRef;
  const rootNavigationRef = obj.getRootNavigationRef();
  if (null != rootNavigationRef) {
    const obj2 = { modal };
    rootNavigationRef.navigate("modal", obj2);
  }
}
function handlePoppedModal() {
  const obj = NavigationRouteUtils;
  obj.popModal();
}
function pushFirstOpenModal(arg0, arg1) {
  const iter = arg0[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let props;
    let obj = nextResult;
    let isOpenResult;
    if (nextResult != null) {
      let isOpen = nextResult.isOpen;
      if (isOpen != null) {
        isOpenResult = isOpen(APP, arg1);
      }
    }
    let component = obj.getComponent();
    let store = obj.store;
    let getProps;
    if (store != null) {
      getProps = store.getProps;
    }
    if (typeof getProps === "function") {
      let store2 = obj.store;
      props = store2.getProps();
    } else {
      props = {};
    }
    let obj2 = { key: nextResult.key };
    let tmp12 = handlePushedModal(getDeprecatedModalDataDefault(component, obj2, props));
    iter.return();
  }
}
function createPushModalHandler() {
  let closure_0 = [...arguments];
  return () => {
    pushFirstOpenModal(closure_0);
  };
}
const UserRequiredActions = Constants.UserRequiredActions;
const APP = Constants.AppContext.APP;
const EMAIL_VERIFICATION_MODAL_OPEN = "EMAIL_VERIFICATION_MODAL_OPEN";
let closure_14 = {
  key: "EMAIL_VERIFICATION_MODAL_OPEN",
  store: UserRequiredActionStore,
  closable: false,
  center: true,
  isOpen(arg0, arg1) {
    let action = arg1;
    const tmp3 = isFullScreenVerificationModalRequiredDefault;
    if (arg1 == null) {
      action = UserRequiredActionStore.getAction();
    }
    return tmp3(action, constants.LEGACY_REQUIRED_ACTIONS_LOCATION_NATIVE);
  },
  getComponent() {
    return require("VerificationModal").default;
  }
};
const USER_REQUIRED_ACTION_UPDATE = "USER_REQUIRED_ACTION_UPDATE";
let closure_16 = {
  key: "USER_REQUIRED_ACTION_UPDATE",
  store: UserRequiredActionStore,
  center: true,
  isOpen(arg0, arg1) {
    let action = arg1;
    if (arg1 == null) {
      action = UserRequiredActionStore.getAction();
    }
    return action === UserRequiredActions.AGREEMENTS;
  },
  getComponent() {
    return require("NewTermsModal").default;
  }
};
class DeprecatedModalManager extends AutomaticLifecycleManager {
  constructor() {
    let obj2;
    let obj3;
    let obj4;
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    let obj = {
      CONNECTION_OPEN_SUPPLEMENTAL: createPushModalHandler(closure_16, closure_14),
      EMAIL_VERIFICATION_MODAL_OPEN: createPushModalHandler(closure_14),
      USER_REQUIRED_ACTION_UPDATE(requiredAction) {
        if (null == requiredAction.requiredAction) {
          const obj = NavigationRouteUtils;
          const tmp7 = USER_REQUIRED_ACTION_UPDATE;
          if (obj.isModalOpen(USER_REQUIRED_ACTION_UPDATE)) {
            const tmp5Result = NavigationRouteUtils;
            tmp5Result.popModal(tmp7);
          }
          const tmp5Result3 = NavigationRouteUtils;
          const tmp9 = EMAIL_VERIFICATION_MODAL_OPEN;
          if (tmp5Result3.isModalOpen(EMAIL_VERIFICATION_MODAL_OPEN)) {
            const tmp5Result4 = NavigationRouteUtils;
            tmp5Result4.popModal(tmp9);
          }
        } else {
          const items = [closure_1_16, closure_1_14];
          pushFirstOpenModal(items, requiredAction.requiredAction);
        }
      },
      GUILD_SETTINGS_OPEN: createPushModalHandler(obj2),
      NOTIFICATION_SETTINGS_MODAL_OPEN: createPushModalHandler(obj3),
      CREATE_INVITE_MODAL_OPEN: createPushModalHandler(obj4),
      GUILD_SETTINGS_CLOSE: handlePoppedModal,
      NOTIFICATION_SETTINGS_MODAL_CLOSE: handlePoppedModal,
      PREMIUM_PAYMENT_MODAL_CLOSE: handlePoppedModal,
      EMAIL_VERIFICATION_MODAL_CLOSE: handlePoppedModal,
      CREATE_INVITE_MODAL_CLOSE: handlePoppedModal,
      QUICKSWITCHER_HIDE: handlePoppedModal,
      IFE_EXPERIMENT_SEARCH_MODAL_CLOSE: handlePoppedModal
    };
    obj2 = {
      key: "GUILD_SETTINGS_OPEN",
      store: GuildSettingsStore,
      closable: false,
      getComponent() {
        return require("GuildSettingsModal").default;
      }
    };
    obj3 = {
      key: "NOTIFICATION_SETTINGS_MODAL_OPEN",
      store: NotificationSettingsModalStore,
      closable: false,
      getComponent() {
        return require("NotificationSettingsModal").default;
      }
    };
    obj4 = {
      key: "CREATE_INVITE_MODAL_OPEN",
      store: CreateInviteModalStore,
      closable: false,
      getComponent() {
        return require("InviteSettingsModal").default;
      }
    };
    applyArgumentsResult.actions = obj;
    return applyArgumentsResult;
  }
}
const deprecatedModalManager = new DeprecatedModalManager();
const result = size.fileFinishedImporting("modules/main_tabs_v2/native/modal/DeprecatedModalManager.tsx");

export default deprecatedModalManager;
