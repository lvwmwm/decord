// Module ID: 1547
// Function ID: 1548
// Name: react
// Dependencies: [19, 1548]
// Exports: useRoute

// Module 1547 (react)
import _mod1548 from "module_1548" /* 1548 */;
import react from "react" /* 19 */;


export function useRoute() {
  const context = react.useContext(_mod1548.NavigationRouteContext);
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
