// Module ID: 14007
// Function ID: 14008
// Name: ConjureShareLinkMaxAgeStore
// Dependencies: [504, 14008, 572, 2]

// Module 14007 (ConjureShareLinkMaxAgeStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import conjureShareLinkMaxAges from "conjureShareLinkMaxAges" /* 14008 */;
import size from "module_2" /* 2 */;

let obj = { maxAgeByProjectId: {} };
const PersistedStore = get_initializedDefault.PersistedStore;
class ConjureShareLinkMaxAgeStore extends PersistedStore {
  initialize(arg0) {

  }
  getState() {
    return obj;
  }
  getMaxAge(id) {
    let CONJURE_SHARE_LINK_DEFAULT_MAX_AGE = obj.maxAgeByProjectId[id];
    if (null == CONJURE_SHARE_LINK_DEFAULT_MAX_AGE) {
      CONJURE_SHARE_LINK_DEFAULT_MAX_AGE = conjureShareLinkMaxAges.CONJURE_SHARE_LINK_DEFAULT_MAX_AGE;
    } else {
      const CONJURE_SHARE_LINK_MAX_AGES = conjureShareLinkMaxAges.CONJURE_SHARE_LINK_MAX_AGES;
    }
    return CONJURE_SHARE_LINK_DEFAULT_MAX_AGE;
  }
}
const prototype = ConjureShareLinkMaxAgeStore.prototype;
ConjureShareLinkMaxAgeStore.displayName = "ConjureShareLinkMaxAgeStore";
ConjureShareLinkMaxAgeStore.persistKey = "ConjureShareLinkMaxAge";
let obj2 = {
  CONJURE_SHARE_LINK_MAX_AGE_SET: function handleSet(arg0) {
    let maxAge;
    let obj2;
    let projectId;
    ({ projectId, maxAge } = arg0);
    let flag = obj.maxAgeByProjectId[projectId] !== maxAge;
    if (flag) {
      obj = { maxAgeByProjectId: obj2 };
      obj2 = {};
      const merged = Object.assign(obj.maxAgeByProjectId);
      obj2[projectId] = maxAge;
      flag = true;
    }
    return flag;
  }
};
const conjureShareLinkMaxAgeStore = new ConjureShareLinkMaxAgeStore(DispatcherDefault, obj2);
const result = size.fileFinishedImporting("modules/conjure/share/ConjureShareLinkMaxAgeStore.tsx");

export default conjureShareLinkMaxAgeStore;
