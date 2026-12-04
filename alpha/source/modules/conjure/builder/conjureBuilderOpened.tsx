// Module ID: 19081
// Function ID: 19082
// Name: conjureBuilderOpened
// Dependencies: [19, 5402, 504, 7846, 2]
// Exports: useTrackConjureBuilderOpened

// Module 19081 (conjureBuilderOpened)
import ConjureAnalytics from "ConjureAnalytics" /* 7846 */;
import react from "react" /* 19 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5402 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let result = size.fileFinishedImporting("modules/conjure/builder/conjureBuilderOpened.tsx");

export function useTrackConjureBuilderOpened(projectId, entryPoint) {
  _require = projectId;
  let str = entryPoint;
  if (entryPoint === undefined) {
    str = "unknown";
  }
  let ref;
  let obj = require("get initialized");
  const items = [ref];
  const items1 = [projectId];
  const stateFromStores = obj.useStateFromStores(items, () => {
    const tmp2 = null != projectId && null != ConjureProjectStore.getProject(tmp);
    return tmp2;
  }, items1);
  ref = stateFromStores.useRef(null);
  const items2 = [projectId, str, stateFromStores];
  const effect = stateFromStores.useEffect(() => {
    const tmp2 = null != projectId && stateFromStores && ref.current !== tmp;
    if (tmp2) {
      ref.current = projectId;
      const obj = ConjureAnalytics;
      const result = obj.trackConjureBuilderOpened(tmp, str);
    }
  }, items2);
  return stateFromStores.useCallback((arg0) => ref.current === arg0, []);
}
