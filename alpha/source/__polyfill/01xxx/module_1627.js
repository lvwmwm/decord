// Module ID: 1627
// Function ID: 1628
// Dependencies: [19, 1511, 1607]
// Exports: useLinkTo

// Module 1627
import BaseNavigationContainer from "BaseNavigationContainer" /* 1511 */;
import _mod1607 from "module_1607" /* 1607 */;
import react from "react" /* 19 */;


export function useLinkTo() {
  const context = react.useContext(BaseNavigationContainer.NavigationContainerRefContext);
  let obj = _mod1607;
  const buildAction = obj.useBuildAction();
  const items = [buildAction, context];
  return react.useCallback(function(arg0) {
    const obj = context;
    if (undefined === context) {
      const _Error = Error;
      const self = this;
      const self2 = this;
      const error = new Error("Couldn't find a navigation object. Is your component inside NavigationContainer?");
      throw error;
    } else {
      obj.dispatch(buildAction(arg0));
    }
  }, items);
}
