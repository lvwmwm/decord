// Module ID: 10709
// Function ID: 10710
// Name: conjureProjectLeaveRequests
// Dependencies: [19, 2]
// Exports: requestConjureProjectLeave, useConjureProjectLeaveRequests

// Module 10709 (conjureProjectLeaveRequests)
import react_mod from "react" /* 19 */;
import size from "module_2" /* 2 */;

let react = react_mod;
const set = new Set();
const result = size.fileFinishedImporting("modules/conjure/builder/conjureProjectLeaveRequests.tsx");

export function requestConjureProjectLeave(c0, arg1) {
  const items = [...set];
  for (const item10011 of items) {
    let item10011Result = item10011(c0, arg1);
    continue;
  }
}
export function useConjureProjectLeaveRequests(projectId, set) {
  react = projectId;
  const current = set;
  let closure_2 = react.useRef(set);
  const layoutEffect = react.useLayoutEffect(() => {
    closure_2.current = current;
  });
  const items = [projectId];
  const effect = react.useEffect(() => {
    let ref;
    function listener(arg0, AUTO_DISMISS) {
      if (arg0 === listener) {
        ref.current(AUTO_DISMISS);
      }
    }
    current.add(listener);
    return () => {
      set.delete(listener);
    };
  }, items);
}
