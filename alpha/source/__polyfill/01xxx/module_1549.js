// Module ID: 1549
// Function ID: 1550
// Dependencies: [19, 21, 1550, 1552]
// Exports: NavigationProvider

// Module 1549
import Fragment from "Fragment" /* 21 */;
import _mod1550 from "module_1550" /* 1550 */;
import react from "react" /* 19 */;

const jsx = Fragment.jsx;
let context = react.createContext(undefined);

export const NavigationRouteContext = context;
export const NamedRouteContextListContext = react.createContext(undefined);
export function NavigationProvider(route) {
  let children;
  route = route.route;
  ({ navigation, children } = route);
  context = react.useContext(_mod1550.IsFocusedContext);
  let tmp5 = null != context;
  const context1 = react.useContext(_mod1550.FocusedRouteKeyContext);
  if (tmp5) {
    tmp5 = !context;
  }
  const Provider = context.Provider;
  const Provider2 = tmp(1552).NavigationContext.Provider;
  return <Provider value={route}>{null}</Provider>;
}
