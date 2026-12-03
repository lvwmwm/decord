// Module ID: 1544
// Function ID: 1545
// Name: react
// Dependencies: [19, 1545]
// Exports: useRoute

// Module 1544 (react)
import _mod1545 from "module_1545" /* 1545 */;
import react from "react" /* 19 */;


export function useRoute() {
  const context = react.useContext(_mod1545.NavigationRouteContext);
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
