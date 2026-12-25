// Module ID: 16109
// Function ID: 16110
// Name: LabsFeedbackStore
// Dependencies: [5928, 9939, 1392, 16110, 16111, 16112, 504, 572, 2]

// Module 16109 (LabsFeedbackStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import isLabsFeedbackBypassEnabledDefault from "isLabsFeedbackBypassEnabled" /* 16110 */;
import LabsFeedbackGate from "LabsFeedbackGate" /* 16111 */;
import LabsFeedbackTypes from "LabsFeedbackTypes" /* 16112 */;
import DevSettingsStore from "DevSettingsStore" /* 5928 */;
import DeveloperExperimentStore from "DeveloperExperimentStore" /* 9939 */;
import UserStore from "UserStore" /* 1392 */;
import size from "module_2" /* 2 */;

let obj = { onSince: {}, promptedAt: {}, lastActivePromptAt: null };
let closure_8 = {};
let id = null;
let closure_10 = null;
const PersistedStore = get_initializedDefault.PersistedStore;
class LabsFeedbackStore extends PersistedStore {
  initialize(arg0) {
    let tmp4;
    obj = UserStore;
    this.waitFor(DevSettingsStore, DeveloperExperimentStore, UserStore);
    closure_8 = {};
    closure_10 = null;
    const currentUser = UserStore.getCurrentUser();
    id = undefined;
    if (currentUser != null) {
      id = currentUser.id;
    }
    if (id == null) {
      id = null;
    }
    if (null != arg0) {
      const obj2 = {};
      const merged = Object.assign(obj);
      const merged1 = Object.assign(arg0);
      tmp4 = obj2;
    } else {
      tmp4 = obj;
    }
    obj = tmp4;
    let labs2;
    const currentUser1 = obj.getCurrentUser();
    let labs;
    if (currentUser1 != null) {
      labs = currentUser1.labs;
    }
    if (null != labs) {
      labs2 = currentUser1.labs;
      const _Object = Object;
      const _Object2 = Object;
      const entries = Object.entries(obj.onSince);
      const fromEntriesResult = fromEntries(entries.filter((item) => {
        let tmp;
        [tmp] = item;
        let enabled;
        if (labs2[tmp] != null) {
          enabled = tmp2.enabled;
        }
        return true === enabled;
      }));
      const _Object3 = Object;
      const _Object4 = Object;
      if (Object.keys(fromEntriesResult).length !== Object.keys(obj.onSince).length) {
        const obj3 = { onSince: fromEntriesResult };
        const merged2 = Object.assign(obj);
        obj = obj3;
      }
    }
  }
  getState() {
    return obj;
  }
  getOnSince(arg0) {
    let tmp = obj.onSince[arg0];
    if (tmp == null) {
      tmp = null;
    }
    return tmp;
  }
  getLastTypedAt() {
    return closure_10;
  }
}
const prototype = LabsFeedbackStore.prototype;
LabsFeedbackStore.displayName = "LabsFeedbackStore";
LabsFeedbackStore.persistKey = "LabsFeedbackStore";
let obj2 = {
  LOGOUT: function resetAccount() {
    closure_8 = {};
    closure_10 = null;
    id = null;
    return true;
  },
  CONNECTION_OPEN: function handleConnectionOpen() {
    obj = UserStore;
    const currentUser = UserStore.getCurrentUser();
    id = undefined;
    if (currentUser != null) {
      id = currentUser.id;
    }
    if (id == null) {
      id = null;
    }
    if (null != id && id !== id) {
      closure_8 = {};
      closure_10 = null;
      id = null;
    }
    let labs2;
    const currentUser1 = obj.getCurrentUser();
    let labs;
    if (currentUser1 != null) {
      labs = currentUser1.labs;
    }
    let flag = false;
    if (null != labs) {
      labs2 = currentUser1.labs;
      const _Object = Object;
      const _Object2 = Object;
      const entries = Object.entries(obj.onSince);
      const fromEntriesResult = fromEntries(entries.filter((item) => {
        let tmp;
        [tmp] = item;
        let enabled;
        if (labs2[tmp] != null) {
          enabled = tmp2.enabled;
        }
        return true === enabled;
      }));
      const _Object3 = Object;
      const _Object4 = Object;
      let flag2 = Object.keys(fromEntriesResult).length !== Object.keys(obj.onSince).length;
      if (flag2) {
        const obj2 = { onSince: fromEntriesResult };
        const merged = Object.assign(obj);
        obj = obj2;
        flag2 = true;
      }
      flag = flag2;
    }
    if (!flag) {
      flag = tmp3;
    }
    return flag;
  },
  CURRENT_USER_UPDATE: function handleCurrentUserUpdate(user) {
    obj = UserStore;
    user = user.user;
    const currentUser = UserStore.getCurrentUser();
    id = undefined;
    if (currentUser != null) {
      id = currentUser.id;
    }
    if (id == null) {
      id = null;
    }
    if (null != id && id !== id) {
      closure_8 = {};
      closure_10 = null;
      id = null;
    }
    let tmp6 = tmp3;
    if (null != user.labs) {
      const currentUser1 = obj.getCurrentUser();
      let labs;
      if (currentUser1 != null) {
        labs = currentUser1.labs;
      }
      let flag = false;
      if (null != labs) {
        const labs2 = currentUser1.labs;
        const _Object = Object;
        const _Object2 = Object;
        const entries = Object.entries(obj.onSince);
        const fromEntriesResult = fromEntries(entries.filter((item) => {
          let tmp;
          [tmp] = item;
          let enabled;
          if (labs2[tmp] != null) {
            enabled = tmp2.enabled;
          }
          return true === enabled;
        }));
        const _Object3 = Object;
        const _Object4 = Object;
        let flag2 = Object.keys(fromEntriesResult).length !== Object.keys(obj.onSince).length;
        if (flag2) {
          const obj2 = { onSince: fromEntriesResult };
          const merged = Object.assign(obj);
          obj = obj2;
          flag2 = true;
        }
        flag = flag2;
      }
      if (!flag) {
        flag = tmp3;
      }
      tmp6 = flag;
    }
    return tmp6;
  },
  DISCORD_LABS_SET_ENABLED_START: function handleSetEnabledStart(arg0) {
    let enabled;
    let labId;
    let requestId;
    ({ requestId, labId, enabled } = arg0);
    const currentUser = UserStore.getCurrentUser();
    id = undefined;
    if (currentUser != null) {
      id = currentUser.id;
    }
    if (id == null) {
      id = null;
    }
    if (null != id && id !== id) {
      closure_8 = {};
      closure_10 = null;
      id = null;
    }
    if (null != id) {
      obj = {};
      const merged = Object.assign(closure_8);
      const obj2 = { requestId, enabled };
      obj[labId] = obj2;
      closure_8 = obj;
    }
    return null != id && id !== id;
  },
  DISCORD_LABS_SET_ENABLED_SUCCESS: function handleSetEnabledSuccess(labId) {
    labId = labId.labId;
    const requestId = labId.requestId;
    const currentUser = UserStore.getCurrentUser();
    id = undefined;
    if (currentUser != null) {
      id = currentUser.id;
    }
    if (id == null) {
      id = null;
    }
    let flag = null != id && id !== id;
    if (flag) {
      closure_8 = {};
      closure_10 = null;
      id = null;
    }
    let requestId1;
    if (closure_8[labId] != null) {
      requestId1 = tmp5.requestId;
    }
    if (requestId1 === requestId) {
      let tmp7;
      const _Object3 = Object;
      const _Object4 = Object;
      const fromEntries2 = Object.fromEntries;
      const entries = Object.entries(closure_8);
      closure_8 = fromEntries2(entries.filter((item) => {
        let tmp;
        [tmp] = item;
        return tmp !== labId;
      }));
      const obj2 = {};
      const enabled = tmp5.enabled;
      const merged = Object.assign(obj);
      const onSince = obj.onSince;
      if (enabled) {
        obj = {};
        const merged1 = Object.assign(onSince);
        const _Date = Date;
        obj[labId] = Date.now();
        obj2.onSince = obj;
        tmp7 = obj2;
      } else {
        const _Object = Object;
        const _Object2 = Object;
        const entries1 = Object.entries(onSince);
        obj2.onSince = fromEntries(entries1.filter((item) => {
          let tmp;
          [tmp] = item;
          return tmp !== labId;
        }));
        tmp7 = obj2;
      }
      obj = tmp7;
      flag = true;
    }
    return flag;
  },
  DISCORD_LABS_SET_ENABLED_FAILURE: function handleSetEnabledFailure(labId) {
    labId = labId.labId;
    const requestId = labId.requestId;
    const currentUser = UserStore.getCurrentUser();
    id = undefined;
    if (currentUser != null) {
      id = currentUser.id;
    }
    if (id == null) {
      id = null;
    }
    if (null != id && id !== id) {
      closure_8 = {};
      closure_10 = null;
      id = null;
    }
    let requestId1;
    if (closure_8[labId] != null) {
      requestId1 = tmp6.requestId;
    }
    if (requestId1 === requestId) {
      const _Object = Object;
      const _Object2 = Object;
      const entries = Object.entries(closure_8);
      closure_8 = fromEntries(entries.filter((item) => {
        let tmp;
        [tmp] = item;
        return tmp !== labId;
      }));
    }
    return null != id && id !== id;
  },
  DISCORD_LABS_FEEDBACK_PROMPT_SHOWN: function handlePromptShown(arg0) {
    let labId;
    let obj2;
    let promptVersion;
    let shownAt;
    let surface;
    ({ surface, shownAt } = arg0);
    ({ labId, promptVersion } = arg0);
    let flag = !isLabsFeedbackBypassEnabledDefault();
    isLabsFeedbackBypassEnabledDefault();
    if (flag) {
      obj = { promptedAt: obj2, lastActivePromptAt: shownAt };
      const merged = Object.assign(obj);
      obj2 = {};
      const merged1 = Object.assign(obj.promptedAt);
      obj2[LabsFeedbackGate.getPromptKey(labId, promptVersion, surface)] = shownAt;
      LabsFeedbackGate;
      const obj4 = LabsFeedbackTypes;
      if (!obj4.isActiveSurface(surface)) {
        shownAt = obj.lastActivePromptAt;
      }
      flag = true;
    }
    return flag;
  },
  TYPING_START_LOCAL: function handleTypingStartLocal() {
    closure_10 = Date.now();
    return false;
  }
};
const labsFeedbackStore = new LabsFeedbackStore(DispatcherDefault, obj2);
const result = size.fileFinishedImporting("modules/discord_labs/feedback/LabsFeedbackStore.tsx");

export default labsFeedbackStore;
