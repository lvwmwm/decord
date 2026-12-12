// Module ID: 19577
// Function ID: 19578
// Name: useSearchMessageResultsVisibility
// Dependencies: [19, 2124, 19578, 504, 1091, 13345, 2]
// Exports: default

// Module 19577 (useSearchMessageResultsVisibility)
import SearchSessionAnalyticsManagerDefault from "SearchSessionAnalyticsManager" /* 13345 */;
import useSearchResultsNavigationFocusedDefault from "useSearchResultsNavigationFocused" /* 19578 */;
import react from "react" /* 19 */;
import AppStateStore from "AppStateStore" /* 2124 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap, importDefault, state;

const result = size.fileFinishedImporting("modules/search/native/hooks/useSearchMessageResultsVisibility.tsx");

export default function useSearchMessageResultsVisibility(arg0, arg1) {
  let closure_0;
  let closure_1;
  let closure_2;
  _require = arg0;
  importDefault = arg1;
  let tmp = useSearchResultsNavigationFocusedDefault();
  dependencyMap = tmp;
  const items = [AppStateStore];
  const obj = require("get initialized");
  const stateFromStores = obj.useStateFromStores(items, () => {
    state = state.getState();
    return state === closure_0(closure_2[4]).AppStates.ACTIVE;
  });
  const items1 = [arg0, arg1, tmp, stateFromStores];
  const layoutEffect = stateFromStores.useLayoutEffect(() => {
    let tmp2 = closure_1;
    const setSurfaceActive = SearchSessionAnalyticsManagerDefault.messageResults.setSurfaceActive;
    SearchSessionAnalyticsManagerDefault.messageResults;
    const tmp = closure_0;
    if (closure_1) {
      tmp2 = closure_2;
    }
    if (tmp2) {
      tmp2 = stateFromStores;
    }
    setSurfaceActive(tmp, tmp2);
  }, items1);
  const items2 = [arg0];
  const layoutEffect1 = stateFromStores.useLayoutEffect(() => () => {
    const messageResults = closure_1(closure_2[5]).messageResults;
    return messageResults.dispose(closure_1_0);
  }, items2);
};
