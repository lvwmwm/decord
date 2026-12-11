// Module ID: 10863
// Function ID: 10864
// Name: conjurePublishEvalVisit
// Dependencies: [19, 2]
// Exports: markConjurePublishEvalShown, useConjureChatVisitOpenedAt, useConjurePublishEvalShownThisVisit, useConjurePublishEvalVisit

// Module 10863 (conjurePublishEvalVisit)
import react_mod from "react" /* 19 */;
import size from "module_2" /* 2 */;

const f100129 = (fn) => fn();
const f100131 = () => {
  let tmp2 = null;
  if (null != projectId) {
    let value = map.get(tmp);
    if (value == null) {
      value = null;
    }
    tmp2 = value;
  }
  return tmp2;
};
function subscribe(arg0) {
  let closure_0 = arg0;
  set.add(arg0);
  return () => set.delete(closure_0);
}
let react = react_mod;
const map = new Map();
let set = new Set();
let result = size.fileFinishedImporting("modules/conjure/publish_eval/conjurePublishEvalVisit.tsx");

export function useConjurePublishEvalVisit(projectId, arg1) {
  react = projectId;
  let closure_1 = arg1;
  const items = [projectId, arg1];
  const effect = react.useEffect(() => {
    if (null != projectId) {
      const tmp2 = set;
      if (tmp2) {
        const _Date = Date;
        set = map.set;
        const obj = { openedAt: Date.now(), shownEvalId: null };
        const result = set(tmp, obj);
        let item = set.forEach(f100129);
        return () => {
          set.delete(projectId);
          const item = closure_2_2.forEach(f100129);
        };
      }
    }
  }, items);
  react = projectId;
  return react.useSyncExternalStore(subscribe, f100131);
}
export function markConjurePublishEvalShown(arg0, publishTurnId) {
  const value = map.get(arg0);
  const tmp3 = null != value && value.shownEvalId !== publishTurnId;
  if (tmp3) {
    const obj = { shownEvalId: publishTurnId };
    const merged = Object.assign(value);
    const result = set(arg0, obj);
    const item = set.forEach(f100129);
  }
}
export function useConjureChatVisitOpenedAt(projectId) {
  react = projectId;
  const syncExternalStore = react.useSyncExternalStore(subscribe, f100131);
  let openedAt;
  if (syncExternalStore != null) {
    openedAt = syncExternalStore.openedAt;
  }
  if (openedAt == null) {
    openedAt = null;
  }
  return openedAt;
}
export function useConjurePublishEvalShownThisVisit(projectId) {
  react = projectId;
  const syncExternalStore = react.useSyncExternalStore(subscribe, f100131);
  let shownEvalId;
  if (syncExternalStore != null) {
    shownEvalId = syncExternalStore.shownEvalId;
  }
  return null != shownEvalId;
}
