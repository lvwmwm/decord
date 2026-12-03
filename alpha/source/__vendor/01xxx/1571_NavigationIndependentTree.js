// Module ID: 1571
// Function ID: 1572
// Name: NavigationIndependentTree
// Dependencies: [19, 21, 1545, 1548, 1572, 1546, 1523]
// Exports: NavigationIndependentTree

// Module 1571 (NavigationIndependentTree)
import Fragment from "Fragment" /* 21 */;
import _mod1545 from "module_1545" /* 1545 */;
import _mod1546 from "module_1546" /* 1546 */;
import react2 from "react" /* 1548 */;
import react3 from "react" /* 1572 */;
import react from "react" /* 19 */;

const jsx = Fragment.jsx;

export function NavigationIndependentTree(children) {
  children = children.children;
  const Provider = _mod1545.NavigationRouteContext.Provider;
  const Provider2 = react2.NavigationContext.Provider;
  const Provider3 = react3.NavigationFocusedRouteStateContext.Provider;
  const Provider4 = _mod1546.IsFocusedContext.Provider;
  return <Provider value="t">{0}</Provider>;
}
