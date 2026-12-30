// Module ID: 19594
// Function ID: 19595
// Name: conjureBuilderOpened
// Dependencies: [19, 5552, 1273, 11065, 504, 7511, 19595, 2]
// Exports: useTrackConjureBuilderOpened

// Module 19594 (conjureBuilderOpened)
import conjureBuilderPresence2 from "conjureBuilderPresence" /* 19595 */;
import react from "react" /* 19 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap, projectId;

let tmp;
const v1 = tmp(1273);
const ConjureAnalytics = tmp(11065);
let result = size.fileFinishedImporting("modules/conjure/builder/conjureBuilderOpened.tsx");

export function useTrackConjureBuilderOpened(projectId1, entryPoint, arg2) {
  let closure_2;
  _require = projectId1;
  let str = entryPoint;
  if (entryPoint === undefined) {
    str = "unknown";
  }
  dependencyMap = arg2;
  let ref;
  let obj = require("get initialized");
  const items = [ref];
  const items1 = [projectId1];
  const stateFromStores = obj.useStateFromStores(items, () => {
    const tmp2 = null != projectId1 && null != ConjureProjectStore.getProject(tmp);
    return tmp2;
  }, items1);
  ref = stateFromStores.useRef(null);
  const callback = stateFromStores.useCallback((arg0) => {
    const current = ref.current;
    const tmp = ref;
    if (current != null) {
      current.end(arg0);
    }
    tmp.current = null;
  }, []);
  const tmp3 = str(7511)((arg0) => {
    let tmp10;
    const tmp = require;
    let obj = conjureBuilderPresence2;
    const conjureBuilderPresence = obj.getConjureBuilderPresence();
    if (null != arg0) {
      tmp10 = callback(arg0);
    } else if ("away" === conjureBuilderPresence) {
      tmp10 = callback("background");
    } else {
      if (null != projectId) {
        let tmp4;
        if (closure_2 != null) {
          tmp4 = closure_2();
        }
        if (false !== tmp4) {
          const current2 = ref.current;
          projectId = undefined;
          if (current2 != null) {
            projectId = current2.projectId;
          }
          if (projectId !== projectId) {
            callback("project_switch");
          }
          const tmp8 = null != ref.current || stateFromStores;
          if (tmp8) {
            if (ref.current == null) {
              projectId = tmp14;
              let closure_1 = str;
              const tmpResult = v1;
              const v4Result = tmpResult.v4();
              const _Date = Date;
              let closure_3 = Date.now();
              let c4 = null;
              let closure_5 = 0;
              const tmpResult2 = ConjureAnalytics;
              let result = tmpResult2.trackConjureBuilderOpened(tmp14, str, v4Result);
              let obj2 = {
                projectId,
                setActive(arg0) {
                            const timestamp = Date.now();
                            if (null != c4) {
                              const _Math = Math;
                              closure_5 = closure_5 + Math.max(0, timestamp - c4);
                            }
                            let tmp4 = null;
                            if (arg0) {
                              tmp4 = timestamp;
                            }
                            c4 = tmp4;
                          },
                end(close_reason) {
                            if (null != c4) {
                              const _Math = Math;
                              closure_5 = closure_5 + Math.max(0, tmp - c4);
                            }
                            c4 = null;
                            const bound = Math.max(0, Date.now() - closure_3);
                            const obj = projectId1(closure_2_2[3]);
                            const obj2 = { duration_ms: bound, active_duration_ms: Math.min(closure_5, bound), close_reason };
                            const result = obj.trackConjureBuilderSessionEnded(closure_0, closure_1, v4Result, obj2);
                          }
              };
              ref.current = obj2;
            }
            const current = tmp15.current;
            current.setActive("active" === conjureBuilderPresence);
          }
        }
      }
      tmp10 = callback("unmount");
    }
    return tmp10;
  });
  let closure_6 = tmp3;
  const items2 = [tmp3, projectId1, stateFromStores];
  const effect = stateFromStores.useEffect(() => closure_6(), items2);
  const items3 = [tmp3, callback];
  const effect1 = stateFromStores.useEffect(() => {
    let closure_0;
    let projectId1;
    const obj = projectId1(closure_2[6]);
    projectId1 = obj.subscribeConjureBuilderPresence(closure_6);
    return () => {
      closure_0();
      callback("unmount");
    };
  }, items3);
  return stateFromStores.useCallback((arg0) => {
    const current = ref.current;
    projectId = undefined;
    if (current != null) {
      projectId = current.projectId;
    }
    return projectId === arg0;
  }, []);
}
