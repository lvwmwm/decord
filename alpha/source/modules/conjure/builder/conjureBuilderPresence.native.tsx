// Module ID: 19627
// Function ID: 19628
// Name: conjureBuilderPresence
// Dependencies: [2127, 1071, 5544, 2]
// Exports: getConjureBuilderPresence, subscribeConjureBuilderPresence

// Module 19627 (conjureBuilderPresence)
import Constants from "Constants" /* 1071 */;
import RootNavigationRef from "RootNavigationRef" /* 5544 */;
import AppStateStore from "AppStateStore" /* 2127 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const AppStates = Constants.AppStates;
const result = size.fileFinishedImporting("modules/conjure/builder/conjureBuilderPresence.native.tsx");

export function getConjureBuilderPresence() {
  let str = "active";
  if (AppStateStore.getState() === AppStates.BACKGROUND) {
    str = "away";
  }
  return str;
}
export function subscribeConjureBuilderPresence(arg0) {
  let closure_0;
  _require = arg0;
  function handleChange() {
    closure_0();
  }
  AppStateStore.addChangeListener(handleChange);
  let obj = require("RootNavigationRef");
  let rootNavigationRef = obj.getRootNavigationRef();
  if (rootNavigationRef != null) {
    rootNavigationRef.addListener("state", handleChange);
  }
  return () => {
    AppStateStore.removeChangeListener(handleChange);
    const obj = RootNavigationRef;
    const rootNavigationRef = obj.getRootNavigationRef();
    const tmp = handleChange;
    if (rootNavigationRef != null) {
      rootNavigationRef.removeListener("state", tmp);
    }
  };
}
