// Module ID: 1575
// Function ID: 1576
// Name: NavigationIndependentTree
// Dependencies: [19, 21, 1549, 1552, 1576, 1550, 1527]
// Exports: NavigationIndependentTree

// Module 1575 (NavigationIndependentTree)
import Fragment from "Fragment" /* 21 */;
import _mod1549 from "module_1549" /* 1549 */;
import _mod1550 from "module_1550" /* 1550 */;
import react2 from "react" /* 1552 */;
import react3 from "react" /* 1576 */;
import react from "react" /* 19 */;

const jsx = Fragment.jsx;

export function NavigationIndependentTree(children) {
  children = children.children;
  const Provider = _mod1549.NavigationRouteContext.Provider;
  const Provider2 = react2.NavigationContext.Provider;
  const Provider3 = react3.NavigationFocusedRouteStateContext.Provider;
  const Provider4 = _mod1550.IsFocusedContext.Provider;
  return <Provider value="t">{0}</Provider>;
}
