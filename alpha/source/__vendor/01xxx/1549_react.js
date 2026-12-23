// Module ID: 1549
// Function ID: 1550
// Name: react
// Dependencies: [19, 1550]
// Exports: useRoute

// Module 1549 (react)
import _mod1550 from "module_1550" /* 1550 */;
import react from "react" /* 19 */;


export function useRoute() {
  const context = react.useContext(_mod1550.NavigationRouteContext);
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
