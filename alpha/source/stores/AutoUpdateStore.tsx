// Module ID: 15643
// Function ID: 15644
// Name: AutoUpdateStore
// Dependencies: [504, 572, 2]

// Module 15643 (AutoUpdateStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

function handleChangeState(type) {
  UPDATE_NOT_AVAILABLE = type.type;
}
function withdrawPhoenixSwitch() {
  if (null == c1) {
    return false;
  } else {
    c1 = null;
  }
}
let UPDATE_NOT_AVAILABLE = "UPDATE_NOT_AVAILABLE";
let c1 = null;
const Store = get_initializedDefault.Store;
class AutoUpdateStore extends Store {
  getState() {
    return UPDATE_NOT_AVAILABLE;
  }
  isPhoenixSwitchReady() {
    return null != c1;
  }
}
const prototype = AutoUpdateStore.prototype;
AutoUpdateStore.displayName = "AutoUpdateStore";
const obj = {
  CHECKING_FOR_UPDATES: handleChangeState,
  UPDATE_NOT_AVAILABLE: handleChangeState,
  UPDATE_AVAILABLE: handleChangeState,
  UPDATE_MANUALLY: handleChangeState,
  UPDATE_ERROR: handleChangeState,
  UPDATE_DOWNLOADED: handleChangeState,
  AUTO_UPDATER_PHOENIX_SWITCH_READY: function handlePhoenixSwitchReady(userId) {
    userId = userId.userId;
    if (c1 === userId) {
      return false;
    } else {
      c1 = userId;
    }
  },
  MULTI_ACCOUNT_SWITCH_START: withdrawPhoenixSwitch,
  LOGOUT: withdrawPhoenixSwitch,
  CONNECTION_OPEN: function handleConnectionOpen(user) {
    if (null != c1) {
      if (user.user.id !== c1) {
        c1 = null;
      }
    }
    return false;
  }
};
const autoUpdateStore = new AutoUpdateStore(DispatcherDefault, obj);
const result = size.fileFinishedImporting("stores/AutoUpdateStore.tsx");

export default autoUpdateStore;
