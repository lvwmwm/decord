// Module ID: 1628
// Function ID: 1629
// Dependencies: [19, 1512, 1608]
// Exports: useLinkTo

// Module 1628
import BaseNavigationContainer from "BaseNavigationContainer" /* 1512 */;
import _mod1608 from "module_1608" /* 1608 */;
import react from "react" /* 19 */;


export function useLinkTo() {
  const context = react.useContext(BaseNavigationContainer.NavigationContainerRefContext);
  let obj = _mod1608;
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
