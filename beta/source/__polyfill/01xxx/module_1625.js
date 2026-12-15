// Module ID: 1625
// Function ID: 1626
// Dependencies: [19, 1509, 1605]
// Exports: useLinkTo

// Module 1625
import BaseNavigationContainer from "BaseNavigationContainer" /* 1509 */;
import _mod1605 from "module_1605" /* 1605 */;
import react from "react" /* 19 */;


export function useLinkTo() {
  const context = react.useContext(BaseNavigationContainer.NavigationContainerRefContext);
  let obj = _mod1605;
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
