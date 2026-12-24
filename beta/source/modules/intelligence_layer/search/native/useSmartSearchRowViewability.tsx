// Module ID: 19982
// Function ID: 19983
// Name: useSmartSearchRowViewability
// Dependencies: [19, 2127, 19929, 12413, 12406, 504, 1091, 2]
// Exports: useSmartSearchRowViewability

// Module 19982 (useSmartSearchRowViewability)
import SearchSessionAnalyticsManagerDefault from "SearchSessionAnalyticsManager" /* 12406 */;
import SmartSearchAnalyticsManagerDefault from "SmartSearchAnalyticsManager" /* 12413 */;
import react from "react" /* 19 */;
import AppStateStore from "AppStateStore" /* 2127 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, state;

let result = size.fileFinishedImporting("modules/intelligence_layer/search/native/useSmartSearchRowViewability.tsx");

export function useSmartSearchRowViewability() {
  let closure_0;
  let stateFromStores;
  const tmp = stateFromStores(19929)();
  _require = tmp;
  const items = [tmp];
  const effect = react.useEffect(() => {
    const obj = SmartSearchAnalyticsManagerDefault;
    const result = obj.setIsNavigationFocused(closure_0, SearchSessionAnalyticsManagerDefault);
  }, items);
  let obj = require("get initialized");
  const items1 = [AppStateStore];
  stateFromStores = obj.useStateFromStores(items1, () => {
    state = state.getState();
    return state === closure_0(dependencyMap[6]).AppStates.ACTIVE;
  });
  const items2 = [stateFromStores];
  const effect1 = react.useEffect(() => {
    const obj = SmartSearchAnalyticsManagerDefault;
    obj.setIsAppActive(stateFromStores, SearchSessionAnalyticsManagerDefault);
  }, items2);
  const effect2 = react.useEffect(() => () => {
    const obj = stateFromStores(closure_1_2[3]);
    obj.setIsRowViewable(false, stateFromStores(closure_1_2[4]));
  }, []);
}
