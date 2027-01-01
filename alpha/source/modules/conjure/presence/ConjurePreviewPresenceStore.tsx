// Module ID: 19074
// Function ID: 19075
// Name: ConjurePreviewPresenceStore
// Dependencies: [32, 1348, 504, 572, 2]

// Module 19074 (ConjurePreviewPresenceStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import _modDef1348 from "module_1348" /* 1348 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import size from "module_2" /* 2 */;

let set;

function findLatestLocal(arg0) {
  if (null == arg0) {
    return null;
  } else {
    let tmp = null;
    const values = map.values();
    for (const item10012 of values) {
      let tmp7 = item10012.applicationId === arg0;
      if (tmp7) {
        let tmp9 = null == tmp;
        if (!tmp9) {
          tmp9 = tmp6.updatedAt >= tmp.updatedAt;
        }
        tmp7 = tmp9;
      }
      if (tmp7) {
        tmp = item10012;
      }
      continue;
    }
    return tmp;
  }
}
let closure_3 = Object.freeze([]);
const map = new Map();
const map1 = new Map();
const Store = get_initializedDefault.Store;
class ConjurePreviewPresenceStore extends Store {
  getLocalActivity(arg0) {
    const tmp = findLatestLocal(arg0);
    let activity;
    if (tmp != null) {
      activity = tmp.activity;
    }
    if (activity == null) {
      activity = null;
    }
    return activity;
  }
  getLocalUpdatedAt(arg0) {
    const tmp = findLatestLocal(arg0);
    let num;
    if (tmp != null) {
      num = tmp.updatedAt;
    }
    if (num == null) {
      num = 0;
    }
    return num;
  }
  getRemoteEntries(projectId) {
    let value = map1.get(projectId);
    if (value == null) {
      value = closure_3;
    }
    return value;
  }
}
const prototype = ConjurePreviewPresenceStore.prototype;
ConjurePreviewPresenceStore.displayName = "ConjurePreviewPresenceStore";
let obj = {
  CONJURE_PREVIEW_ACTIVITY_UPDATE: function handlePreviewActivityUpdate(arg0) {
    let activity;
    let applicationId;
    let socketId;
    ({ socketId, applicationId, activity } = arg0);
    if (null != activity) {
      if (null != applicationId) {
        const value = map.get(socketId);
        let flag = null == value || value.applicationId !== applicationId;
        const tmp6 = map;
        if (!flag) {
          flag = !_modDef1348(value.activity, activity);
        }
        if (flag) {
          const _Date = Date;
          const obj = { applicationId, frameId: tmp, activity, updatedAt: Date.now() };
          set = tmp6.set;
          const result = set(socketId, obj);
          flag = true;
        }
        return flag;
      }
    }
    return map.delete(socketId);
  },
  CONJURE_PREVIEW_ACTIVITIES_SET: function handlePreviewActivitiesSet(arg0) {
    let entries;
    let projectId;
    ({ projectId, entries } = arg0);
    let value = map1.get(projectId);
    if (value == null) {
      value = closure_3;
    }
    let flag = !_modDef1348(value, entries);
    _modDef1348(value, entries);
    if (flag) {
      if (0 === entries.length) {
        map1.delete(projectId);
        flag = true;
      } else {
        const result = obj.set(projectId, entries);
        flag = true;
      }
    }
    return flag;
  },
  CONJURE_CHAT_CONN_STATE: function handleChatConnState(connState) {
    const deleteResult = "open" !== connState.connState && map1.delete(tmp);
    return deleteResult;
  },
  RPC_APP_DISCONNECTED: function handleRpcAppDisconnected(socketId) {
    return map.delete(socketId.socketId);
  },
  FRAME_STOP: function handleFrameStop(frameId) {
    let tmp6;
    let tmp7;
    frameId = frameId.frameId;
    let flag = false;
    const applicationId = frameId.applicationId;
    const tmp2 = map[Symbol.iterator]();
    while (tmp2 !== undefined) {
      let tmp9;
      let tmp5 = _slicedToArray(tmp3, 2);
      [tmp6, tmp7] = tmp5;
      if (null != frameId) {
        tmp9 = tmp7.frameId === frameId;
      } else {
        tmp9 = tmp7.applicationId === applicationId;
      }
      if (tmp9) {
        let deleteResult = map.delete(tmp6);
        flag = true;
      }
      continue;
    }
    return flag;
  },
  LOGOUT: function handleLogout() {
    let flag = 0 !== map.size;
    const obj = map;
    if (!flag) {
      flag = 0 !== map1.size;
    }
    if (flag) {
      obj.clear();
      map1.clear();
      flag = true;
    }
    return flag;
  }
};
const conjurePreviewPresenceStore = new ConjurePreviewPresenceStore(DispatcherDefault, obj);
let result = size.fileFinishedImporting("modules/conjure/presence/ConjurePreviewPresenceStore.tsx");

export default conjurePreviewPresenceStore;
