// Module ID: 8050
// Function ID: 8051
// Name: ConjureLastPublishStatusStore
// Dependencies: [504, 558, 8000, 572, 2]

// Module 8050 (ConjureLastPublishStatusStore)
import get_initializedDefault from "get initialized" /* 504 */;
import shallowEqual from "shallowEqual" /* 558 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import conjureViewsStatus from "conjureViewsStatus" /* 8000 */;
import size from "module_2" /* 2 */;

let closure_3;

let obj = { statuses: [] };
const _false = obj;
const PersistedStore = get_initializedDefault.PersistedStore;
class ConjureLastPublishStatusStore extends PersistedStore {
  initialize(arg0) {
    let tmp = arg0;
    if (arg0 == null) {
      tmp = obj;
    }
    closure_3 = tmp;
  }
  getState() {
    return closure_3;
  }
  getPublishStatus(arg0) {
    let closure_0 = arg0;
    const statuses = closure_3.statuses;
    const found = statuses.find((projectId) => projectId.projectId === closure_0);
    let status;
    if (found != null) {
      status = found.status;
    }
    if (status == null) {
      status = null;
    }
    return status;
  }
}
const prototype = ConjureLastPublishStatusStore.prototype;
ConjureLastPublishStatusStore.displayName = "ConjureLastPublishStatusStore";
ConjureLastPublishStatusStore.persistKey = "ConjureLastPublishStatus";
let obj2 = {
  CONJURE_PROJECT_PUBLISH_STATUS_UPDATE: function handleProjectPublishStatusUpdate(projectId) {
    let items;
    let newUiUnpublished;
    let previewAppChannels;
    let publishState;
    let surface;
    projectId = projectId.projectId;
    ({ publishState, surface, previewAppChannels, newUiUnpublished } = projectId);
    if (newUiUnpublished === undefined) {
      newUiUnpublished = false;
    }
    let flag = projectId.safetyHold;
    if (flag === undefined) {
      flag = false;
    }
    let views = projectId.views;
    if (views === undefined) {
      views = null;
    }
    const statuses = closure_3.statuses;
    const findIndexResult = statuses.findIndex((projectId) => projectId.projectId === projectId);
    let status;
    if (findIndexResult >= 0) {
      status = closure_3.statuses[findIndexResult].status;
    }
    let result = null != status && status.publishState === publishState && status.surface === surface;
    if (result) {
      obj = shallowEqual;
      result = obj.areArraysShallowEqual(status.previewAppChannels, previewAppChannels);
    }
    if (result) {
      let flag2 = status.newUiUnpublished;
      if (flag2 == null) {
        flag2 = false;
      }
      result = flag2 === newUiUnpublished;
    }
    if (result) {
      let flag3 = status.safetyHold;
      if (flag3 == null) {
        flag3 = false;
      }
      result = flag3 === flag;
    }
    if (result) {
      let views1 = status.views;
      const sameConjureViewsStatus = conjureViewsStatus.sameConjureViewsStatus;
      conjureViewsStatus;
      if (views1 == null) {
        views1 = null;
      }
      result = sameConjureViewsStatus(views1, views);
    }
    if (result) {
      if (findIndexResult === closure_3.statuses.length - 1) {
        return false;
      }
    }
    if (!result) {
      status = { publishState, surface, previewAppChannels, newUiUnpublished, safetyHold: flag, views };
      const obj2 = { publishState, surface, previewAppChannels, newUiUnpublished, safetyHold: flag, views };
    }
    const statuses1 = closure_3.statuses;
    const obj3 = { statuses: items.slice(-20) };
    items = [];
    items[HermesBuiltin.arraySpread(items, statuses1.filter((projectId) => projectId.projectId !== f95908), 0)] = { projectId, status };
    closure_3 = obj3;
  },
  CONJURE_PROJECT_DELETE_SUCCESS: function handleProjectDeleteSuccess(projectId) {
    let statuses1;
    projectId = projectId.projectId;
    const statuses = closure_3.statuses;
    if (statuses.some((projectId) => projectId.projectId === projectId)) {
      obj = { statuses: statuses1.filter((projectId) => projectId.projectId !== projectId) };
      statuses1 = closure_3.statuses;
      closure_3 = obj;
    } else {
      return false;
    }
  },
  LOGOUT: function handleLogout() {
    closure_3 = obj;
  }
};
const conjureLastPublishStatusStore = new ConjureLastPublishStatusStore(DispatcherDefault, obj2);
let result = size.fileFinishedImporting("modules/conjure/publish/ConjureLastPublishStatusStore.tsx");

export default conjureLastPublishStatusStore;
