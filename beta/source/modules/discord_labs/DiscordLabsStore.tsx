// Module ID: 15532
// Function ID: 15533
// Name: DiscordLabsStore
// Dependencies: [1389, 559, 15533, 504, 572, 2]

// Module 15532 (DiscordLabsStore)
import get_initializedDefault from "get initialized" /* 504 */;
import BackoffDefault from "Backoff" /* 559 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import DiscordLabsDefinitions from "DiscordLabsDefinitions" /* 15533 */;
import UserStore from "UserStore" /* 1389 */;
import size from "module_2" /* 2 */;

let closure_11, closure_12;

function withoutLab(arg0, arg1) {
  let closure_0 = arg1;
  const entries = Object.entries(arg0);
  return fromEntries(entries.filter((item) => {
    let tmp;
    [tmp] = item;
    return tmp !== labId;
  }));
}
const FetchState = { NOT_FETCHED: 0, [0]: "NOT_FETCHED", FETCHING: 1, [1]: "FETCHING", FETCHED: 2, [2]: "FETCHED", ERROR: 3, [3]: "ERROR" };
let closure_4 = [];
const set = new Set();
let closure_7 = [];
let NOT_FETCHED = FetchState.NOT_FETCHED;
let c9 = null;
let c10 = null;
const unpackModuleId = {};
const authStore2 = {};
const tmp3 = new BackoffDefault(5000, 300000);
let closure_13 = tmp3;
let c14 = 0;
const Store = get_initializedDefault.Store;
class DiscordLabsStore extends Store {
  initialize() {
    this.waitFor(UserStore);
  }
  getLabIds() {
    return closure_4;
  }
  canEnableLab(arg0) {
    return !set.has(arg0);
  }
  getFetchState() {
    return NOT_FETCHED;
  }
  getAvailableLabIds() {
    return closure_7;
  }
  getAvailableFetchState() {
    return NOT_FETCHED;
  }
  shouldFetchAvailableLabIds() {
    let tmp2 = NOT_FETCHED === obj.NOT_FETCHED;
    if (!tmp2) {
      let tmp4 = NOT_FETCHED === tmp.ERROR;
      if (tmp4) {
        const _Date = Date;
        tmp4 = Date.now() >= c14;
      }
      tmp2 = tmp4;
    }
    return tmp2;
  }
  isLabEnabled(arg0) {
    let tmp = closure_12[arg0];
    if (tmp == null) {
      const currentUser = UserStore.getCurrentUser();
      let enabled;
      if (currentUser != null) {
        const labs = currentUser.labs;
        if (labs != null) {
          if (labs[arg0] != null) {
            enabled = tmp5.enabled;
          }
        }
      }
      tmp = true === enabled;
    }
    return tmp;
  }
  isLabUpdating(arg0) {
    return null != closure_11[arg0];
  }
}
const prototype = DiscordLabsStore.prototype;
let obj2 = {
  DISCORD_LABS_FETCH_START: function handleFetchStart(requestId) {
    requestId = requestId.requestId;
    NOT_FETCHED = obj.FETCHING;
  },
  DISCORD_LABS_FETCH_SUCCESS: function handleFetchSuccess(requestId) {
    let labIds;
    let lockedLabIds;
    ({ labIds, lockedLabIds } = requestId);
    if (requestId.requestId !== c9) {
      return false;
    } else {
      closure_4 = labIds.filter(DiscordLabsDefinitions.isDefinedLab);
      const _Set = Set;
      const self = this;
      const self2 = this;
      new Set(lockedLabIds.filter(DiscordLabsDefinitions.isDefinedLab));
      NOT_FETCHED = obj.FETCHED;
    }
  },
  DISCORD_LABS_FETCH_FAILURE: function handleFetchFailure(requestId) {
    if (requestId.requestId !== c9) {
      return false;
    } else {
      NOT_FETCHED = obj.ERROR;
    }
  },
  DISCORD_LABS_AVAILABLE_FETCH_START: function handleAvailableFetchStart(requestId) {
    requestId = requestId.requestId;
    NOT_FETCHED = obj.FETCHING;
  },
  DISCORD_LABS_AVAILABLE_FETCH_SUCCESS: function handleAvailableFetchSuccess(labIds) {
    labIds = labIds.labIds;
    if (labIds.requestId !== c10) {
      return false;
    } else {
      closure_7 = labIds.filter(DiscordLabsDefinitions.isDefinedLab);
      NOT_FETCHED = obj.FETCHED;
      closure_13.succeed();
    }
  },
  DISCORD_LABS_AVAILABLE_FETCH_FAILURE: function handleAvailableFetchFailure(requestId) {
    if (requestId.requestId !== c10) {
      return false;
    } else {
      NOT_FETCHED = obj.ERROR;
      const _Date = Date;
      const timestamp = Date.now();
      c14 = timestamp + closure_13.fail();
    }
  },
  DISCORD_LABS_SET_ENABLED_START: function handleSetEnabledStart(labId) {
    let enabled;
    let requestId;
    labId = labId.labId;
    const obj = {};
    ({ requestId, enabled } = labId);
    const merged = Object.assign(closure_12);
    obj[labId] = enabled;
    closure_12 = obj;
    const obj2 = {};
    const merged1 = Object.assign(closure_11);
    obj2[labId] = requestId;
    closure_11 = obj2;
  },
  DISCORD_LABS_SET_ENABLED_SUCCESS: function handleSetEnabledSuccess(labId) {
    labId = labId.labId;
    if (closure_11[labId] !== labId.requestId) {
      return false;
    } else {
      const _Object = Object;
      const _Object2 = Object;
      const entries = Object.entries(closure_11);
      closure_11 = fromEntries(entries.filter((item) => {
        let tmp;
        [tmp] = item;
        return tmp !== labId;
      }));
      const f109783 = (arg0) => {
        currentUser = currentUser.getCurrentUser();
        let enabled;
        if (currentUser != null) {
          const labs = currentUser.labs;
          if (labs != null) {
            if (labs[arg0] != null) {
              enabled = tmp3.enabled;
            }
          }
        }
        return true === enabled === closure_12[arg0];
      };
      const _Object3 = Object;
      const keys = Object.keys(closure_12);
      const found = keys.filter((item) => {
        let tmp2 = null == closure_11[item];
        if (tmp2) {
          tmp2 = f109784(item);
        }
        return tmp2;
      });
      if (0 !== found.length) {
        closure_12 = found.reduce(withoutLab, closure_12);
      }
    }
  },
  DISCORD_LABS_SET_ENABLED_FAILURE: function handleSetEnabledFailure(labId) {
    labId = labId.labId;
    if (closure_11[labId] !== labId.requestId) {
      return false;
    } else {
      const tmp = closure_11;
      const _Object = Object;
      const _Object2 = Object;
      const entries = Object.entries(closure_11);
      closure_11 = fromEntries(entries.filter((item) => {
        let tmp;
        [tmp] = item;
        return tmp !== labId;
      }));
      const _Object3 = Object;
      const _Object4 = Object;
      const fromEntries2 = Object.fromEntries;
      const entries1 = Object.entries(closure_12);
      closure_12 = fromEntries2(entries1.filter((item) => {
        let tmp;
        [tmp] = item;
        return tmp !== labId;
      }));
    }
  },
  CURRENT_USER_UPDATE: function handleCurrentUserUpdate() {
    const f109783 = (arg0) => {
      currentUser = currentUser.getCurrentUser();
      let enabled;
      if (currentUser != null) {
        const labs = currentUser.labs;
        if (labs != null) {
          if (labs[arg0] != null) {
            enabled = tmp3.enabled;
          }
        }
      }
      return true === enabled === closure_12[arg0];
    };
    const keys = Object.keys(closure_12);
    const found = keys.filter((item) => {
      let tmp2 = null == closure_11[item];
      if (tmp2) {
        tmp2 = f109784(item);
      }
      return tmp2;
    });
    let flag = 0 !== found.length;
    if (flag) {
      closure_12 = found.reduce(withoutLab, closure_12);
      flag = true;
    }
    return flag;
  },
  CONNECTION_OPEN: function handleConnectionOpen() {
    const f109784 = () => true;
    const keys = Object.keys(closure_12);
    const found = keys.filter((item) => {
      let tmp2 = null == closure_11[item];
      if (tmp2) {
        tmp2 = f109784(item);
      }
      return tmp2;
    });
    let flag = 0 !== found.length;
    if (flag) {
      let tmp2 = closure_12;
      closure_12 = found.reduce(withoutLab, closure_12);
      flag = true;
    }
    return flag;
  },
  LOGOUT: function handleLogout() {
    closure_4 = [];
    new Set();
    closure_7 = [];
    NOT_FETCHED = obj.NOT_FETCHED;
    c9 = null;
    c10 = null;
    closure_11 = {};
    closure_12 = {};
    closure_13.succeed();
    c14 = 0;
  }
};
const discordLabsStore = new DiscordLabsStore(DispatcherDefault, obj2);
const result = size.fileFinishedImporting("modules/discord_labs/DiscordLabsStore.tsx");

export default discordLabsStore;
export { FetchState };
