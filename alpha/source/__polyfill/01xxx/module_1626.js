// Module ID: 1626
// Function ID: 1627
// Dependencies: [19, 1510, 1606]
// Exports: useLinkTo

// Module 1626
import BaseNavigationContainer from "BaseNavigationContainer" /* 1510 */;
import _mod1606 from "module_1606" /* 1606 */;
import react from "react" /* 19 */;


export function useLinkTo() {
  const context = react.useContext(BaseNavigationContainer.NavigationContainerRefContext);
  let obj = _mod1606;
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
