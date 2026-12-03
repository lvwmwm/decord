// Module ID: 1545
// Function ID: 1546
// Dependencies: [19, 21, 1546, 1548]
// Exports: NavigationProvider

// Module 1545
import Fragment from "Fragment" /* 21 */;
import _mod1546 from "module_1546" /* 1546 */;
import react from "react" /* 19 */;

const jsx = Fragment.jsx;
let context = react.createContext(undefined);

export const NavigationRouteContext = context;
export const NamedRouteContextListContext = react.createContext(undefined);
export function NavigationProvider(route) {
  let children;
  route = route.route;
  ({ navigation, children } = route);
  context = react.useContext(_mod1546.IsFocusedContext);
  let tmp5 = null != context;
  const context1 = react.useContext(_mod1546.FocusedRouteKeyContext);
  if (tmp5) {
    tmp5 = !context;
  }
  const Provider = context.Provider;
  const Provider2 = tmp(1548).NavigationContext.Provider;
  return <Provider value={route}>{null}</Provider>;
}
