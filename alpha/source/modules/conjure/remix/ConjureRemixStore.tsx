// Module ID: 8053
// Function ID: 8054
// Name: ConjureRemixStore
// Dependencies: [504, 572, 2]

// Module 8053 (ConjureRemixStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

const map = new Map();
const map1 = new Map();
const map2 = new Map();
const set = new Set();
const set1 = new Set();
const map3 = new Map();
let items = [];
let closure_7 = items;
const Store = get_initializedDefault.Store;
class ConjureRemixStore extends Store {
  getFailure(arg0) {
    return map.get(arg0);
  }
  getSetupStartedAt(arg0) {
    let value;
    if (null === map.get(arg0)) {
      value = map2.get(arg0);
    }
    return value;
  }
  getSetupStage(arg0) {
    let value;
    if (null === map.get(arg0)) {
      value = map1.get(arg0);
    }
    return value;
  }
  isSetupCompleted(arg0) {
    return set1.has(arg0);
  }
  getSourceLive(projectId) {
    return map3.get(projectId);
  }
  isStarting(arg0) {
    return set.has(arg0);
  }
  getOfferedCopyWidgetApplicationIds() {
    return closure_7;
  }
}
const prototype = ConjureRemixStore.prototype;
let obj = {
  CONJURE_REMIX_STATE_SET: function handleRemixStateSet(pending) {
    let failed;
    let projectId;
    let sourceLive;
    let stage;
    ({ projectId, failed, stage, sourceLive } = pending);
    if (pending.pending) {
      set1.delete(projectId);
      map3.delete(projectId);
      const tmp20 = null == failed && null !== map.get(projectId);
      if (tmp20) {
        const _Date = Date;
        const result = map2.set(projectId, Date.now());
      }
      if (null == failed) {
        if (null != stage) {
          const result1 = map1.set(projectId, stage);
        }
        const result2 = map.set(projectId, failed);
        return true;
      }
      if (null != failed) {
        map1.delete(projectId);
      }
    } else {
      map2.delete(projectId);
      map1.delete(projectId);
      const value = map3.get(projectId);
      if (null != sourceLive) {
        const result3 = obj.set(projectId, sourceLive);
      } else {
        map3.delete(projectId);
      }
      const hasItem = set1.has(projectId);
      set1.add(projectId);
      const tmp14 = map.delete(projectId) || tmp || !hasItem || value !== sourceLive;
      return tmp14;
    }
  },
  CONJURE_REMIX_STARTING_SET: function handleRemixStartingSet(projectId) {
    let deleteResult2;
    projectId = projectId.projectId;
    if (projectId.starting) {
      set1.delete(projectId);
      map3.delete(projectId);
      const hasItem = set.has(projectId);
      let flag = !hasItem;
      const obj = set;
      if (flag) {
        obj.add(projectId);
        flag = true;
      }
      deleteResult2 = flag;
    } else {
      deleteResult2 = set.delete(projectId);
    }
    return deleteResult2;
  },
  CONJURE_COPY_WIDGET_OFFER_SET: function handleCopyWidgetOfferSet(applicationId) {
    applicationId = applicationId.applicationId;
    const offered = applicationId.offered;
    let flag = closure_7.includes(applicationId) !== offered;
    if (flag) {
      let found;
      if (offered) {
        items = [];
        items[HermesBuiltin.arraySpread(items, closure_7, 0)] = applicationId;
        found = items;
      } else {
        found = arr.filter((item) => item !== applicationId);
      }
      closure_7 = found;
      flag = true;
    }
    return flag;
  },
  LOGOUT: function handleLogout() {
    const tmp = closure_7.length > 0 || set1.size > 0 || map3.size > 0 || map1.size > 0 || map.size > 0 || set.size > 0;
    closure_7 = items;
    set1.clear();
    map3.clear();
    map1.clear();
    map.clear();
    map2.clear();
    set.clear();
    return tmp;
  }
};
const conjureRemixStore = new ConjureRemixStore(DispatcherDefault, obj);
let result = size.fileFinishedImporting("modules/conjure/remix/ConjureRemixStore.tsx");

export default conjureRemixStore;
