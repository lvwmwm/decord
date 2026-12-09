// Module ID: 15570
// Function ID: 15571
// Name: ConnectivityIndicatorStateStore
// Dependencies: [9708, 502, 6131, 5107, 2124, 1071, 3, 15571, 504, 1482, 572, 2]

// Module 15570 (ConnectivityIndicatorStateStore)
import LoggerDefault from "Logger" /* 3 */;
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import NetworkUtilsDefault from "NetworkUtils" /* 1482 */;
import CacheStore from "CacheStore" /* 9708 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import MessageStore from "MessageStore" /* 6131 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5107 */;
import AppStateStore from "AppStateStore" /* 2124 */;
import size from "module_2" /* 2 */;

let c16, c21, c24, closure_13, delayMs;

function updateState() {
  let immediate;
  let obj;
  let obj11;
  let obj15;
  let obj19;
  let obj3;
  let obj7;
  let timeout;
  let tmp21;
  let tmp26;
  let tmp2 = c19;
  if (!tmp2) {
    const tmp3 = AppStateStore;
    if (AppStateStore.getState() !== AppStates.BACKGROUND) {
      if (null != closure_16) {
        let UNKNOWN;
        let tmp10;
        if (null != closure_15) {
          const tmp6 = closure_16;
          if (tmp6) {
            UNKNOWN = constants.OFFLINE;
            tmp10 = constants;
          } else {
            const tmp7 = closure_15;
            if (!tmp7) {
              tmp10 = constants;
              UNKNOWN = constants.ONLINE;
            } else {
              UNKNOWN = constants.CONNECTING;
              tmp10 = constants;
            }
          }
        }
        if (obj.HIDDEN === immediate) {
          if (tmp10.OFFLINE === UNKNOWN) {
            const obj2 = { delayed: obj3 };
            obj3 = { state: obj.NO_CONNECTION, delayMs: delayMs2 };
            obj = obj2;
          } else if (tmp10.CONNECTING === UNKNOWN) {
            const obj4 = { state: obj.WAITING_FOR_NETWORK, delayMs: tmp26 };
            if (CacheStore.hasCache()) {
              const obj17 = state(15571);
              let num2 = obj17.getConfig({ location: "ConnectivityIndicatorStateStore" }).timeoutMs;
              if (num2 == null) {
                num2 = 10000;
              }
              tmp26 = num2;
            } else {
              tmp26 = delayMs2;
            }
            obj = { delayed: obj4 };
            const obj5 = { delayed: obj4 };
          } else {
            if (tmp10.ONLINE !== UNKNOWN) {
              const UNKNOWN4 = tmp10.UNKNOWN;
            }
            obj = {};
          }
        } else if (obj.BACK_ONLINE === immediate) {
          if (tmp10.OFFLINE === UNKNOWN) {
            const obj6 = { delayed: obj7 };
            obj7 = { state: obj.NO_CONNECTION, delayMs: delayMs2 };
            obj = obj6;
          } else if (tmp10.CONNECTING === UNKNOWN) {
            const obj8 = { state: obj.WAITING_FOR_NETWORK, delayMs: tmp21 };
            if (CacheStore.hasCache()) {
              const obj12 = state(15571);
              let num = obj12.getConfig({ location: "ConnectivityIndicatorStateStore" }).timeoutMs;
              if (num == null) {
                num = 10000;
              }
              tmp21 = num;
            } else {
              tmp21 = delayMs2;
            }
            obj = { delayed: obj8 };
            const obj9 = { delayed: obj8 };
          } else {
            if (tmp10.ONLINE !== UNKNOWN) {
              if (tmp10.UNKNOWN !== UNKNOWN) {
                obj = {};
              }
            }
            const obj10 = { delayed: obj11 };
            obj11 = { state: obj.HIDDEN, delayMs };
            obj = obj10;
          }
        } else {
          if (obj.WAITING_FOR_NETWORK !== immediate) {
            if (obj.WAITING_TO_RETRY !== immediate) {
              if (obj.NO_CONNECTION === immediate) {
                if (tmp10.CONNECTING === UNKNOWN) {
                  const obj13 = { immediate: null != retryAt ? obj.WAITING_TO_RETRY : obj.WAITING_FOR_NETWORK };
                  obj = obj13;
                } else if (tmp10.ONLINE === UNKNOWN) {
                  const obj14 = { immediate: obj.BACK_ONLINE, delayed: obj15 };
                  obj15 = { state: obj.HIDDEN, delayMs };
                  obj = obj14;
                } else {
                  if (tmp10.OFFLINE !== UNKNOWN) {
                    const UNKNOWN2 = tmp10.UNKNOWN;
                  }
                  obj = {};
                }
              }
            }
          }
          if (tmp10.OFFLINE === UNKNOWN) {
            const obj16 = { immediate: obj.NO_CONNECTION };
            obj = obj16;
          } else if (tmp10.ONLINE === UNKNOWN) {
            const obj18 = { immediate: obj.BACK_ONLINE, delayed: obj19 };
            obj19 = { state: obj.HIDDEN, delayMs };
            obj = obj18;
          } else if (tmp10.CONNECTING === UNKNOWN) {
            const obj20 = { immediate: null != retryAt ? obj.WAITING_TO_RETRY : obj.WAITING_FOR_NETWORK };
            obj = obj20;
          } else {
            const UNKNOWN3 = tmp10.UNKNOWN;
            obj = {};
          }
        }
      }
      UNKNOWN = constants.UNKNOWN;
      tmp10 = constants;
    }
    if (null != obj.immediate) {
      immediate = obj.immediate;
      const tmp31 = null !== c14 && c14 === immediate;
      if (tmp31) {
        if (null != timeout) {
          closure_8.verbose("clearing pending state update timer");
          const _clearTimeout = clearTimeout;
          clearTimeout(timeout);
          timeout = null;
        }
        c14 = null;
      }
      if (immediate !== immediate) {
        let _HermesInternal = HermesInternal;
        closure_8.verbose("state changed immediately from " + immediate + " to " + immediate);
        const obj22 = connectivityIndicatorStateStore;
        if (connectivityIndicatorStateStore != null) {
          obj22.emitChange();
        }
      }
    }
    if (null != obj.delayed) {
      const delayed = obj.delayed;
      state = delayed.state;
      delayMs = delayed.delayMs;
      if (null != timeout) {
        closure_8.verbose("clearing existing state update timer because we're scheduling a new one");
        const _clearTimeout3 = clearTimeout;
        clearTimeout(timeout);
      }
      c14 = state;
      const _setTimeout = setTimeout;
      timeout = setTimeout(() => {
        c22 = null;
        c14 = null;
        let tmp2 = state;
        if (state === obj.WAITING_FOR_NETWORK) {
          tmp2 = null != retryAt ? tmp3.WAITING_TO_RETRY : tmp3.WAITING_FOR_NETWORK;
        }
        closure_13 = tmp2;
        if (closure_13 !== tmp2) {
          const _HermesInternal = HermesInternal;
          closure_8.verbose("state changed after a delay from " + closure_13 + " to " + closure_13);
          if (connectivityIndicatorStateStore != null) {
            connectivityIndicatorStateStore.emitChange();
          }
        }
      }, delayMs);
    } else {
      if (null != timeout) {
        closure_8.verbose("clearing pending state update timer");
        const _clearTimeout2 = clearTimeout;
        clearTimeout(timeout);
        timeout = null;
      }
      c14 = null;
    }
  }
  const obj21 = { immediate: obj.HIDDEN };
  obj = obj21;
}
function handleConnectionClosed() {
  const tmp = null != retryAt;
  if (null != closure_24) {
    const _clearTimeout = clearTimeout;
    clearTimeout(closure_24);
    closure_24 = null;
  }
  retryAt = null;
  c17 = false;
  updateState();
  return tmp;
}
function handleLoadingMessagesChanged() {
  const channelId = SelectedChannelStore.getChannelId();
  if (null == channelId) {
    return false;
  } else {
    const isLoadingMessagesResult = MessageStore.isLoadingMessages(channelId);
    if (isLoadingMessagesResult !== c18) {
      c18 = isLoadingMessagesResult;
      updateState();
    }
    return false;
  }
}
function handleAuthStoreChanged() {
  const isAuthenticatedResult = AuthenticationStore.isAuthenticated();
  if (closure_15 !== isAuthenticatedResult) {
    closure_15 = isAuthenticatedResult;
    updateState();
  }
  return false;
}
function handleAppStateUpdate() {
  let timeout;
  state = AppStateStore.getState();
  if (AppStates.ACTIVE === state) {
    if (state === AppStates.BACKGROUND) {
      c19 = true;
      if (null != timeout) {
        const _clearTimeout2 = clearTimeout;
        clearTimeout(timeout);
      }
      const _setTimeout = setTimeout;
      timeout = setTimeout(() => {
        c19 = false;
        c23 = null;
        updateState();
      }, 5000);
    }
  } else if (AppStates.BACKGROUND === state) {
    if (null != timeout) {
      const _clearTimeout = clearTimeout;
      clearTimeout(timeout);
      timeout = null;
    }
  } else {
    const INACTIVE = tmp2.INACTIVE;
  }
  updateState();
  return false;
}
const AppStates = Constants.AppStates;
let tmp2 = new LoggerDefault("ConnectivityIndicatorStateStore");
let closure_8 = tmp2;
const ConnectivityIndicatorState = { HIDDEN: "hidden", WAITING_FOR_NETWORK: "waiting_for_network", WAITING_TO_RETRY: "waiting_to_retry", NO_CONNECTION: "no_connection", BACK_ONLINE: "back_online" };
const constants = { UNKNOWN: "unknown", ONLINE: "online", OFFLINE: "offline", CONNECTING: "connecting" };
let c11 = 2000;
let c12 = 1000;
const HIDDEN = ConnectivityIndicatorState.HIDDEN;
let c14 = null;
let closure_15 = null;
let closure_16 = null;
let c17 = false;
let c18 = false;
let c19 = false;
let state = null;
let retryAt = null;
let c22 = null;
let c23 = null;
let closure_24 = null;
let connectivityIndicatorStateStore = null;
const Store = get_initializedDefault.Store;
class ConnectivityIndicatorStateStore extends Store {
  initialize() {
    this.waitFor(AuthenticationStore, CacheStore, MessageStore, SelectedChannelStore, AppStateStore);
    const items = [MessageStore];
    this.syncWith(items, handleLoadingMessagesChanged);
    const items1 = [AuthenticationStore];
    this.syncWith(items1, handleAuthStoreChanged);
    const items2 = [AppStateStore];
    this.syncWith(items2, handleAppStateUpdate);
    const obj = NetworkUtilsDefault;
    obj.addOfflineCallback(() => {
      c16 = true;
      updateState();
    });
    const obj2 = NetworkUtilsDefault;
    obj2.addOnlineCallback(() => {
      c16 = false;
      updateState();
    });
    const obj3 = NetworkUtilsDefault;
    closure_16 = !obj3.isOnline();
    closure_15 = AuthenticationStore.isAuthenticated();
    updateState();
  }
  getState() {
    return closure_13;
  }
  getNextRetryAt() {
    return retryAt;
  }
}
const prototype = ConnectivityIndicatorStateStore.prototype;
ConnectivityIndicatorStateStore.displayName = "ConnectivityIndicatorStateStore";
let obj2 = {
  CONNECTION_OPEN: function handleConnectionOpen() {
    if (null != closure_24) {
      const _clearTimeout = clearTimeout;
      clearTimeout(closure_24);
      closure_24 = null;
    }
    retryAt = null;
    c17 = true;
    updateState();
    return false;
  },
  CONNECTION_RESUMED: function handleConnectionResumed() {
    if (null != closure_24) {
      const _clearTimeout = clearTimeout;
      clearTimeout(closure_24);
      closure_24 = null;
    }
    retryAt = null;
    c17 = true;
    updateState();
    return false;
  },
  CONNECTION_CLOSED: handleConnectionClosed,
  CONNECTION_INTERRUPTED: handleConnectionClosed,
  CONNECTION_RECONNECT_SCHEDULED: function handleReconnectScheduled(retryAt) {
    let timeout;
    retryAt = retryAt.retryAt;
    let tmp = null != retryAt;
    if (null != timeout) {
      const _clearTimeout = clearTimeout;
      clearTimeout(timeout);
      timeout = null;
    }
    retryAt = null;
    const diff = retryAt - Date.now();
    if (diff > 0) {
      const _setTimeout = setTimeout;
      timeout = setTimeout(() => {
        c24 = null;
        c21 = null;
        updateState();
      }, diff);
    }
    updateState();
    if (!tmp) {
      tmp = null != retryAt;
    }
    return tmp;
  }
};
connectivityIndicatorStateStore = new ConnectivityIndicatorStateStore(DispatcherDefault, obj2);
const result = size.fileFinishedImporting("modules/connectivity/native/ConnectivityIndicatorStateStore.tsx");

export default connectivityIndicatorStateStore;
export { ConnectivityIndicatorState };
