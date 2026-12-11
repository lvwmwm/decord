// Module ID: 7870
// Function ID: 7871
// Name: ConjureRemixStore
// Dependencies: [504, 572, 2]

// Module 7870 (ConjureRemixStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

const map = new Map();
const map1 = new Map();
const set = new Set();
let items = [];
let closure_4 = items;
const Store = get_initializedDefault.Store;
class ConjureRemixStore extends Store {
  getFailure(arg0) {
    return map.get(arg0);
  }
  getSetupStartedAt(arg0) {
    let value;
    if (null === map.get(arg0)) {
      value = map1.get(arg0);
    }
    return value;
  }
  isStarting(arg0) {
    return set.has(arg0);
  }
  getOfferedCopyWidgetApplicationIds() {
    return closure_4;
  }
}
const prototype = ConjureRemixStore.prototype;
const obj = {
  CONJURE_REMIX_STATE_SET: function handleRemixStateSet(pending) {
    let failed;
    let flag;
    let projectId;
    ({ projectId, failed } = pending);
    if (pending.pending) {
      const tmp6 = null == failed && null !== map.get(projectId);
      if (tmp6) {
        const _Date = Date;
        const result = map1.set(projectId, Date.now());
      }
      const result1 = map.set(projectId, failed);
      flag = true;
    } else {
      map1.delete(projectId);
      flag = map.delete(projectId) || tmp;
    }
    return flag;
  },
  CONJURE_REMIX_STARTING_SET: function handleRemixStartingSet(projectId) {
    let deleteResult;
    projectId = projectId.projectId;
    if (projectId.starting) {
      const hasItem = obj.has(projectId);
      let flag = !hasItem;
      if (flag) {
        set.add(projectId);
        flag = true;
      }
      deleteResult = flag;
    } else {
      deleteResult = obj.delete(projectId);
    }
    return deleteResult;
  },
  CONJURE_COPY_WIDGET_OFFER_SET: function handleCopyWidgetOfferSet(applicationId) {
    applicationId = applicationId.applicationId;
    const offered = applicationId.offered;
    let flag = closure_4.includes(applicationId) !== offered;
    if (flag) {
      let found;
      if (offered) {
        items = [];
        items[HermesBuiltin.arraySpread(items, closure_4, 0)] = applicationId;
        found = items;
      } else {
        found = arr.filter((item) => item !== applicationId);
      }
      closure_4 = found;
      flag = true;
    }
    return flag;
  },
  LOGOUT: function handleLogout() {
    let flag = 0 !== closure_4.length;
    if (flag) {
      closure_4 = items;
      flag = true;
    }
    return flag;
  }
};
const conjureRemixStore = new ConjureRemixStore(DispatcherDefault, obj);
let result = size.fileFinishedImporting("modules/conjure/remix/ConjureRemixStore.tsx");

export default conjureRemixStore;
