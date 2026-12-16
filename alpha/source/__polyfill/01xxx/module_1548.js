// Module ID: 1548
// Function ID: 1549
// Dependencies: [19, 21, 1549, 1551]
// Exports: NavigationProvider

// Module 1548
import Fragment from "Fragment" /* 21 */;
import _mod1549 from "module_1549" /* 1549 */;
import react from "react" /* 19 */;

const jsx = Fragment.jsx;
let context = react.createContext(undefined);

export const NavigationRouteContext = context;
export const NamedRouteContextListContext = react.createContext(undefined);
export function NavigationProvider(route) {
  let children;
  route = route.route;
  ({ navigation, children } = route);
  context = react.useContext(_mod1549.IsFocusedContext);
  let tmp5 = null != context;
  const context1 = react.useContext(_mod1549.FocusedRouteKeyContext);
  if (tmp5) {
    tmp5 = !context;
  }
  const Provider = context.Provider;
  const Provider2 = tmp(1551).NavigationContext.Provider;
  return <Provider value={route}>{null}</Provider>;
}
