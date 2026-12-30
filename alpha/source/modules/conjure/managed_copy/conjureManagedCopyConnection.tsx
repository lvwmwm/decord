// Module ID: 11174
// Function ID: 11175
// Name: conjureManagedCopyConnection
// Dependencies: [8061, 572, 8001, 2]
// Exports: checkConjureCopySync, saveConjureDownstreamUpdates, setConjureDownstreamUpdates

// Module 11174 (conjureManagedCopyConnection)
import DispatcherDefault from "Dispatcher" /* 572 */;
import conjureProjectSockets from "conjureProjectSockets" /* 8001 */;
import ConjureManagedCopyStore from "ConjureManagedCopyStore" /* 8061 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault;

let obj = {
  copy_state(event, projectId) {
    projectId = projectId.projectId;
    const obj = DispatcherDefault;
    const obj2 = { type: "CONJURE_COPY_STATE_SET", projectId, event };
    obj.dispatch(obj2);
  },
  copy_sync(event, projectId) {
    projectId = projectId.projectId;
    const value = map.get(projectId);
    const obj = map;
    if (null != value) {
      const _clearTimeout = clearTimeout;
      clearTimeout(value);
      obj.delete(projectId);
    }
    const obj2 = DispatcherDefault;
    const obj3 = { type: "CONJURE_COPY_SYNC_SET", projectId, event };
    obj2.dispatch(obj3);
  },
  downstream_updates(event, projectId) {
    projectId = projectId.projectId;
    const obj = DispatcherDefault;
    const obj2 = { type: "CONJURE_DOWNSTREAM_UPDATES_SET", projectId, event };
    obj.dispatch(obj2);
  }
};
const map = new Map();
let result = size.fileFinishedImporting("modules/conjure/managed_copy/conjureManagedCopyConnection.tsx");

export const managedCopyFrameHandlers = obj;
export function setConjureDownstreamUpdates(projectId, enabled) {
  let closure_0 = enabled;
  const obj = conjureProjectSockets;
  const sendOnConjureSocketResult = obj.sendOnConjureSocket(projectId, "downstream updates", (sendDownstreamUpdates) => sendDownstreamUpdates.sendDownstreamUpdates(closure_0));
  if (sendOnConjureSocketResult) {
    const obj3 = { type: "CONJURE_DOWNSTREAM_UPDATES_REQUEST", projectId, enabled };
    const obj2 = DispatcherDefault;
    obj2.dispatch(obj3);
  }
  return sendOnConjureSocketResult;
}
export function checkConjureCopySync(projectId) {
  _require = projectId;
  let tmp = dependencyMap;
  let obj = require("conjureProjectSockets");
  if (obj.sendOnConjureSocket(projectId, "copy sync check", (sendCheckCopySync) => sendCheckCopySync.sendCheckCopySync())) {
    let obj2 = DispatcherDefault;
    const obj3 = { type: "CONJURE_COPY_SYNC_CHECK_REQUEST", projectId };
    obj2.dispatch(obj3);
    const value = map.get(projectId);
    const obj4 = map;
    if (null != value) {
      const _clearTimeout = clearTimeout;
      clearTimeout(value);
    }
    const _setTimeout = setTimeout;
    const result = obj4.set(projectId, setTimeout(() => {
      map.delete(projectId);
      const tmp = projectId;
      if (ConjureManagedCopyStore.isCheckingSync(projectId)) {
        const obj2 = { type: "CONJURE_COPY_SYNC_CHECK_UNANSWERED", projectId: tmp };
        const obj = DispatcherDefault;
        obj.dispatch(obj2);
      }
    }, 90000));
    return true;
  } else {
    return false;
  }
}
export function saveConjureDownstreamUpdates(projectId, enabled) {
  let _Promise1;
  _require = projectId;
  importDefault = enabled;
  let downstreamUpdates = ConjureManagedCopyStore.getDownstreamUpdates(projectId);
  enabled = undefined;
  if (downstreamUpdates != null) {
    enabled = downstreamUpdates.enabled;
  }
  _require = enabled;
  let tmp3 = enabled;
  let obj = require("conjureProjectSockets");
  const sendOnConjureSocketResult = obj.sendOnConjureSocket(projectId, "downstream updates", (sendDownstreamUpdates) => sendDownstreamUpdates.sendDownstreamUpdates(closure_0));
  if (sendOnConjureSocketResult) {
    let tmp5 = importDefault;
    let obj2 = require("Dispatcher");
    const obj3 = { type: "CONJURE_DOWNSTREAM_UPDATES_REQUEST", projectId, enabled };
    obj2.dispatch(obj3);
  }
  if (sendOnConjureSocketResult) {
    const self = this;
    const self2 = this;
    _Promise1 = new _Promise((fn) => {
      projectId = fn;
      function check() {
        const downstreamUpdates = ConjureManagedCopyStore.getDownstreamUpdates(projectId);
        let pending;
        const obj = ConjureManagedCopyStore;
        if (downstreamUpdates != null) {
          pending = downstreamUpdates.pending;
        }
        if (true !== pending) {
          const _clearTimeout = clearTimeout;
          const tmp3 = null != downstreamUpdates && null == downstreamUpdates.error && downstreamUpdates.enabled === enabled;
          clearTimeout(timerId);
          obj.removeChangeListener(check);
          projectId(tmp3);
        }
      }
      const timerId = setTimeout(() => {
        if (null != enabled) {
          const obj2 = { type: "CONJURE_DOWNSTREAM_UPDATES_UNANSWERED", projectId, enabled: tmp };
          const obj = DispatcherDefault;
          obj.dispatch(obj2);
        }
        clearTimeout(timerId);
        ConjureManagedCopyStore.removeChangeListener(check);
        projectId(false);
      }, 15000);
      let obj = ConjureManagedCopyStore;
      ConjureManagedCopyStore.addChangeListener(check);
      let downstreamUpdates = ConjureManagedCopyStore.getDownstreamUpdates(projectId);
      let pending;
      if (downstreamUpdates != null) {
        pending = downstreamUpdates.pending;
      }
      if (true !== pending) {
        let tmp5 = null != downstreamUpdates && null == downstreamUpdates.error;
        if (tmp5) {
          tmp5 = downstreamUpdates.enabled === check;
        }
        let _clearTimeout = clearTimeout;
        clearTimeout(timerId);
        obj.removeChangeListener(check);
        fn(tmp5);
      }
    });
  } else {
    _Promise1 = _Promise.resolve(false);
  }
  return _Promise1;
}
