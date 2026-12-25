// Module ID: 8047
// Function ID: 8048
// Name: ConjureManagedCopyStore
// Dependencies: [504, 572, 2]

// Module 8047 (ConjureManagedCopyStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

const map = new Map();
const map1 = new Map();
const map2 = new Map();
let set = new Set();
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
  isCheckingSync(arg0) {
    return set.has(arg0);
  }
  getManualCheckedAtMs(arg0) {
    let value = map3.get(arg0);
    if (value == null) {
      value = null;
    }
    return value;
  }
  getDownstreamUpdates(fn) {
    let value = map4.get(fn);
    if (value == null) {
      value = null;
    }
    return value;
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
    const hasItem = set.has(projectId);
    const at = event.at;
    let tmp3 = null;
    const value = map2.get(projectId);
    const obj = set;
    const obj2 = map2;
    if (null != at) {
      const _Date = Date;
      const parsed = Date.parse(at);
      const _Number = Number;
      let tmp6 = null;
      if (!Number.isNaN(parsed)) {
        tmp6 = parsed;
      }
      tmp3 = tmp6;
    }
    if ("updating" !== event.status) {
      obj.delete(projectId);
      let tmp8 = !hasItem;
      if (hasItem) {
        tmp8 = "current" !== event.status && "updated" !== event.status;
        const tmp9 = "current" !== event.status && "updated" !== event.status;
      }
      if (!tmp8) {
        tmp8 = null == tmp3;
      }
      if (!tmp8) {
        tmp8 = event.at === value;
      }
      if (!tmp8) {
        const _Date2 = Date;
        const result = map3.set(projectId, Date.now());
      }
    }
    const result1 = obj2.set(projectId, event.at);
    const obj3 = { status: event.status, atMs: tmp3, message };
    message = event.message;
    if (message == null) {
      message = null;
    }
    const result2 = set(projectId, obj3);
  },
  CONJURE_COPY_SYNC_CHECK_REQUEST: function handleCopySyncCheckRequest(projectId) {
    projectId = projectId.projectId;
    const hasItem = set.has(projectId);
    let flag = !hasItem;
    const obj = set;
    if (flag) {
      obj.add(projectId);
      flag = true;
    }
    return flag;
  },
  CONJURE_COPY_SYNC_CHECK_UNANSWERED: function handleCopySyncCheckUnanswered(projectId) {
    return set.delete(projectId.projectId);
  },
  CONJURE_DOWNSTREAM_UPDATES_SET: function handleDownstreamUpdatesSet(arg0) {
    let error;
    let event;
    let projectId;
    ({ projectId, event } = arg0);
    map.delete(projectId);
    map1.delete(projectId);
    map2.delete(projectId);
    set.delete(projectId);
    map3.delete(projectId);
    const obj = { enabled: event.enabled, pending: false, error };
    error = event.error;
    if (error == null) {
      error = null;
    }
    const result = set(projectId, obj);
  },
  CONJURE_DOWNSTREAM_UPDATES_REQUEST: function handleDownstreamUpdatesRequest(projectId) {
    projectId = projectId.projectId;
    const enabled = projectId.enabled;
    let flag = null != map4.get(projectId);
    const obj = map4;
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
    const value = map4.get(projectId);
    let pending;
    const obj = map4;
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
  }
};
const conjureManagedCopyStore = new ConjureManagedCopyStore(DispatcherDefault, obj);
let result = size.fileFinishedImporting("modules/conjure/managed_copy/ConjureManagedCopyStore.tsx");

export default conjureManagedCopyStore;
