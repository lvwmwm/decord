// Module ID: 7963
// Function ID: 7964
// Name: ConjureRemixStore
// Dependencies: [504, 572, 2]

// Module 7963 (ConjureRemixStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

const map = new Map();
const map1 = new Map();
const map2 = new Map();
const set = new Set();
const set1 = new Set();
let items = [];
let closure_6 = items;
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
  isStarting(arg0) {
    return set.has(arg0);
  }
  getOfferedCopyWidgetApplicationIds() {
    return closure_6;
  }
}
const prototype = ConjureRemixStore.prototype;
let obj = {
  CONJURE_REMIX_STATE_SET: function handleRemixStateSet(pending) {
    let failed;
    let projectId;
    let stage;
    ({ projectId, failed, stage } = pending);
    if (pending.pending) {
      set1.delete(projectId);
      const tmp14 = null == failed && null !== map.get(projectId);
      if (tmp14) {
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
      const hasItem = set1.has(projectId);
      set1.add(projectId);
      const tmp10 = map.delete(projectId) || tmp || !hasItem;
      return tmp10;
    }
  },
  CONJURE_REMIX_STARTING_SET: function handleRemixStartingSet(projectId) {
    let deleteResult1;
    projectId = projectId.projectId;
    if (projectId.starting) {
      set1.delete(projectId);
      const hasItem = set.has(projectId);
      let flag = !hasItem;
      const obj = set;
      if (flag) {
        obj.add(projectId);
        flag = true;
      }
      deleteResult1 = flag;
    } else {
      deleteResult1 = set.delete(projectId);
    }
    return deleteResult1;
  },
  CONJURE_COPY_WIDGET_OFFER_SET: function handleCopyWidgetOfferSet(applicationId) {
    applicationId = applicationId.applicationId;
    const offered = applicationId.offered;
    let flag = closure_6.includes(applicationId) !== offered;
    if (flag) {
      let found;
      if (offered) {
        items = [];
        items[HermesBuiltin.arraySpread(items, closure_6, 0)] = applicationId;
        found = items;
      } else {
        found = arr.filter((item) => item !== applicationId);
      }
      closure_6 = found;
      flag = true;
    }
    return flag;
  },
  LOGOUT: function handleLogout() {
    const tmp = closure_6.length > 0 || set1.size > 0 || map1.size > 0 || map.size > 0 || set.size > 0;
    closure_6 = items;
    set1.clear();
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
