// Module ID: 1574
// Function ID: 1575
// Name: NavigationIndependentTree
// Dependencies: [19, 21, 1548, 1551, 1575, 1549, 1526]
// Exports: NavigationIndependentTree

// Module 1574 (NavigationIndependentTree)
import Fragment from "Fragment" /* 21 */;
import _mod1548 from "module_1548" /* 1548 */;
import _mod1549 from "module_1549" /* 1549 */;
import react2 from "react" /* 1551 */;
import react3 from "react" /* 1575 */;
import react from "react" /* 19 */;

const jsx = Fragment.jsx;

export function NavigationIndependentTree(children) {
  children = children.children;
  const Provider = _mod1548.NavigationRouteContext.Provider;
  const Provider2 = react2.NavigationContext.Provider;
  const Provider3 = react3.NavigationFocusedRouteStateContext.Provider;
  const Provider4 = _mod1549.IsFocusedContext.Provider;
  return <Provider value="t">{0}</Provider>;
}
