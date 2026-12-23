// Module ID: 1576
// Function ID: 1577
// Name: NavigationIndependentTree
// Dependencies: [19, 21, 1550, 1553, 1577, 1551, 1528]
// Exports: NavigationIndependentTree

// Module 1576 (NavigationIndependentTree)
import Fragment from "Fragment" /* 21 */;
import _mod1550 from "module_1550" /* 1550 */;
import _mod1551 from "module_1551" /* 1551 */;
import react2 from "react" /* 1553 */;
import react3 from "react" /* 1577 */;
import react from "react" /* 19 */;

const jsx = Fragment.jsx;

export function NavigationIndependentTree(children) {
  children = children.children;
  const Provider = _mod1550.NavigationRouteContext.Provider;
  const Provider2 = react2.NavigationContext.Provider;
  const Provider3 = react3.NavigationFocusedRouteStateContext.Provider;
  const Provider4 = _mod1551.IsFocusedContext.Provider;
  return <Provider value="t">{0}</Provider>;
}
