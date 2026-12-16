// Module ID: 7943
// Function ID: 7944
// Name: ConjureManagedCopyStore
// Dependencies: [504, 572, 2]
// Exports: dismissConjureUpstreamUpdate

// Module 7943 (ConjureManagedCopyStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

let set;

const map = new Map();
const map1 = new Map();
const map2 = new Map();
const map3 = new Map();
const map4 = new Map();
const Store = get_initializedDefault.Store;
class ConjureManagedCopyStore extends Store {
  getCopy(arg0) {
    let value = map.get(arg0);
    if (value == null) {
      value = null;
    }
    return value;
  }
  getLastSync(arg0) {
    let value = map1.get(arg0);
    if (value == null) {
      value = null;
    }
    return value;
  }
  getDownstreamUpdates(fn) {
    let value = map2.get(fn);
    if (value == null) {
      value = null;
    }
    return value;
  }
  getUpstreamUpdate(arg0) {
    const value = map3.get(arg0);
    let tmp2 = null;
    if (null != value) {
      if (!map4.has(arg0)) {
        tmp2 = value;
      } else {
        tmp2 = null;
      }
    }
    return tmp2;
  }
}
const prototype = ConjureManagedCopyStore.prototype;
let obj = {
  CONJURE_COPY_STATE_SET: function handleCopyStateSet(arg0) {
    let event;
    let projectId;
    let prop;
    let source_name;
    ({ projectId, event } = arg0);
    map2.delete(projectId);
    map3.delete(projectId);
    map4.delete(projectId);
    const obj = { sourceProjectId: event.source_project_id, sourceName: source_name, sourceApplicationId: prop, updatesPaused: true === event.updates_paused };
    source_name = event.source_name;
    set = map.set;
    if (source_name == null) {
      source_name = null;
    }
    prop = event.source_application_id;
    if (prop == null) {
      prop = null;
    }
    const result = set(projectId, obj);
  },
  CONJURE_COPY_SYNC_SET: function handleCopySyncSet(arg0) {
    let event;
    let message;
    let projectId;
    ({ projectId, event } = arg0);
    const at = event.at;
    let tmp = null;
    if (null != at) {
      const _Date = Date;
      const parsed = Date.parse(at);
      const _Number = Number;
      let tmp4 = null;
      if (!Number.isNaN(parsed)) {
        tmp4 = parsed;
      }
      tmp = tmp4;
    }
    const value = map1.get(projectId);
    let lastUpdatedAtMs;
    const tmp5 = map1;
    if (value != null) {
      lastUpdatedAtMs = value.lastUpdatedAtMs;
    }
    if (lastUpdatedAtMs == null) {
      lastUpdatedAtMs = null;
    }
    const last_updated_at = event.last_updated_at;
    let tmp8 = null;
    if (null != last_updated_at) {
      const _Date2 = Date;
      const parsed1 = Date.parse(last_updated_at);
      const _Number2 = Number;
      let tmp11 = null;
      if (!Number.isNaN(parsed1)) {
        tmp11 = parsed1;
      }
      tmp8 = tmp11;
    }
    if (tmp8 == null) {
      if ("updated" === event.status) {
        lastUpdatedAtMs = tmp;
      }
      tmp8 = lastUpdatedAtMs;
    }
    const obj = { status: event.status, atMs: tmp, lastUpdatedAtMs: tmp8, message };
    message = event.message;
    set = tmp5.set;
    if (message == null) {
      message = null;
    }
    const result = set(projectId, obj);
  },
  CONJURE_DOWNSTREAM_UPDATES_SET: function handleDownstreamUpdatesSet(arg0) {
    let error;
    let event;
    let projectId;
    ({ projectId, event } = arg0);
    map.delete(projectId);
    map1.delete(projectId);
    const obj = { enabled: event.enabled, pending: false, error };
    error = event.error;
    set = map2.set;
    if (error == null) {
      error = null;
    }
    const result = set(projectId, obj);
  },
  CONJURE_DOWNSTREAM_UPDATES_REQUEST: function handleDownstreamUpdatesRequest(projectId) {
    projectId = projectId.projectId;
    const enabled = projectId.enabled;
    let flag = null != map2.get(projectId);
    const obj = map2;
    if (flag) {
      const obj2 = { enabled, pending: true, error: null };
      const result = obj.set(projectId, obj2);
      flag = true;
    }
    return flag;
  },
  CONJURE_DOWNSTREAM_UPDATES_UNANSWERED: function handleDownstreamUpdatesUnanswered(projectId) {
    projectId = projectId.projectId;
    const enabled = projectId.enabled;
    const value = map2.get(projectId);
    let pending;
    const obj = map2;
    if (value != null) {
      pending = value.pending;
    }
    let flag = true === pending;
    if (flag) {
      const obj2 = { enabled, pending: false, error: null };
      const result = obj.set(projectId, obj2);
      flag = true;
    }
    return flag;
  },
  CONJURE_UPSTREAM_UPDATE_SET: function handleUpstreamUpdateSet(arg0) {
    let event;
    let projectId;
    let tmp9;
    ({ projectId, event } = arg0);
    if (event.available) {
      let head = event.head;
      if (head == null) {
        head = null;
      }
      const obj = map4;
      if (map4.get(projectId) !== head) {
        obj.delete(projectId);
      }
      const updated_at = event.updated_at;
      const obj2 = { head, updatedAtMs: tmp9 };
      tmp9 = null;
      set = map3.set;
      if (null != updated_at) {
        const _Date = Date;
        const parsed = Date.parse(updated_at);
        const _Number = Number;
        let tmp12 = null;
        if (!Number.isNaN(parsed)) {
          tmp12 = parsed;
        }
        tmp9 = tmp12;
      }
      const result = set(projectId, obj2);
    } else {
      map3.delete(projectId);
      map4.delete(projectId);
    }
  },
  CONJURE_UPSTREAM_UPDATE_DISMISS: function handleUpstreamUpdateDismiss(projectId) {
    projectId = projectId.projectId;
    const value = map3.get(projectId);
    let flag = null != value;
    if (flag) {
      const result = map4.set(projectId, value.head);
      flag = true;
    }
    return flag;
  }
};
const conjureManagedCopyStore = new ConjureManagedCopyStore(DispatcherDefault, obj);
let result = size.fileFinishedImporting("modules/conjure/managed_copy/ConjureManagedCopyStore.tsx");

export default conjureManagedCopyStore;
export function dismissConjureUpstreamUpdate(projectId) {
  const obj = DispatcherDefault;
  const obj2 = { type: "CONJURE_UPSTREAM_UPDATE_DISMISS", projectId };
  obj.dispatch(obj2);
}
