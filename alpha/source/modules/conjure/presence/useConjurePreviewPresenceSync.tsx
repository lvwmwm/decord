// Module ID: 19637
// Function ID: 19638
// Name: useConjurePreviewPresenceSync
// Dependencies: [19, 8052, 19060, 504, 15722, 2]
// Exports: default

// Module 19637 (useConjurePreviewPresenceSync)
import conjurePreviewPresenceConnection from "conjurePreviewPresenceConnection" /* 15722 */;
import react from "react" /* 19 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 8052 */;
import ConjurePreviewPresenceStore from "ConjurePreviewPresenceStore" /* 19060 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap;

let result = size.fileFinishedImporting("modules/conjure/presence/useConjurePreviewPresenceSync.tsx");

export default function useConjurePreviewPresenceSync(projectId, arg1) {
  let closure_1;
  let ref;
  let stateFromStores1;
  _require = projectId;
  dependencyMap = arg1;
  let obj = require("get initialized");
  const items = [stateFromStores1];
  const items1 = [projectId];
  const stateFromStores = obj.useStateFromStores(items, () => {
    let str = "closed";
    if (null != projectId) {
      str = ConjureConnectionStore.getConnState(tmp);
    }
    return str;
  }, items1);
  let obj2 = require("get initialized");
  const items2 = [ref];
  const items3 = [arg1];
  stateFromStores1 = obj2.useStateFromStores(items2, () => ConjurePreviewPresenceStore.getLocalActivity(closure_1), items3);
  ref = stateFromStores.useRef(null);
  const items4 = [stateFromStores, stateFromStores1, projectId];
  const effect = stateFromStores.useEffect(() => {
    if (null != projectId) {
      if ("open" === stateFromStores) {
        if (null == stateFromStores1) {
          const current = ref.current;
          projectId = undefined;
          const tmp7 = ref;
          if (current != null) {
            projectId = current.projectId;
          }
          if (projectId === projectId) {
            const obj3 = conjurePreviewPresenceConnection;
            const result = obj3.sendConjurePreviewActivity(tmp, null);
            tmp7.current = null;
          }
        } else {
          const obj = conjurePreviewPresenceConnection;
          if (obj.sendConjurePreviewActivity(projectId, stateFromStores1)) {
            const obj2 = { projectId, activity: stateFromStores1 };
            ref.current = obj2;
          }
        }
      }
    }
    ref.current = null;
  }, items4);
  const items5 = [projectId];
  const effect1 = stateFromStores.useEffect(() => () => {
    const current = ref.current;
    if (null != current) {
      const obj = projectId(closure_1[4]);
      const result = obj.sendConjurePreviewActivity(current.projectId, null);
      tmp.current = null;
    }
  }, items5);
};
