// Module ID: 19183
// Function ID: 19184
// Name: conjureComposerPrefill
// Dependencies: [19, 2]
// Exports: conjureComposerPrefilledDraft, requestConjureComposerPrefill, useConjureComposerPrefill

// Module 19183 (conjureComposerPrefill)
import react_mod from "react" /* 19 */;
import size from "module_2" /* 2 */;

function subscribe(arg0) {
  let closure_0 = arg0;
  set.add(arg0);
  return () => {
    set.delete(closure_0);
  };
}
let react = react_mod;
let c1 = null;
const set = new Set();
const result = size.fileFinishedImporting("modules/conjure/chat/conjureComposerPrefill.tsx");

export function requestConjureComposerPrefill(projectId, intl) {
  c1 = { projectId, text: intl };
  for (const item10008 of set) {
    let item10008Result = item10008();
    continue;
  }
}
export function conjureComposerPrefilledDraft(current, arg1) {
  const trimEndResult = current.trimEnd();
  let combined = arg1;
  if ("" !== trimEndResult) {
    const _HermesInternal = HermesInternal;
    combined = "" + trimEndResult + "\n" + arg1;
  }
  return combined;
}
export function useConjureComposerPrefill(projectId, arg1, set) {
  let syncExternalStore;
  react = projectId;
  let closure_1 = arg1;
  const current = set;
  syncExternalStore = react.useSyncExternalStore(syncExternalStore, () => closure_1);
  const ref = react.useRef(set);
  const layoutEffect = react.useLayoutEffect(() => {
    ref.current = current;
  });
  const items = [syncExternalStore, projectId, arg1];
  const effect = react.useEffect(() => {
    const tmp = closure_1 && null != syncExternalStore && syncExternalStore === c1 && syncExternalStore.projectId === projectId;
    if (tmp) {
      c1 = null;
      ref.current(syncExternalStore.text);
    }
  }, items);
}
