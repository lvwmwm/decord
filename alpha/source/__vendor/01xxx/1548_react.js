// Module ID: 1548
// Function ID: 1549
// Name: react
// Dependencies: [19, 1549]
// Exports: useRoute

// Module 1548 (react)
import _mod1549 from "module_1549" /* 1549 */;
import react from "react" /* 19 */;


export function useRoute() {
  const context = react.useContext(_mod1549.NavigationRouteContext);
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
