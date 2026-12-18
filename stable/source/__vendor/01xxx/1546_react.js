// Module ID: 1546
// Function ID: 1547
// Name: react
// Dependencies: [19, 1547]
// Exports: useRoute

// Module 1546 (react)
import _mod1547 from "module_1547" /* 1547 */;
import react from "react" /* 19 */;


export function useRoute() {
  const context = react.useContext(_mod1547.NavigationRouteContext);
  if (undefined === context) {
    const _Error = Error;
    const self = this;
    const self2 = this;
    const error = new Error("Couldn't find a route object. Is your component inside a screen in a navigator?");
    throw error;
  } else {
    return context;
  }
}
