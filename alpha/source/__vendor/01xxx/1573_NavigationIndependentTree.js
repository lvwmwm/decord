// Module ID: 1573
// Function ID: 1574
// Name: NavigationIndependentTree
// Dependencies: [19, 21, 1547, 1550, 1574, 1548, 1525]
// Exports: NavigationIndependentTree

// Module 1573 (NavigationIndependentTree)
import Fragment from "Fragment" /* 21 */;
import _mod1547 from "module_1547" /* 1547 */;
import _mod1548 from "module_1548" /* 1548 */;
import react2 from "react" /* 1550 */;
import react3 from "react" /* 1574 */;
import react from "react" /* 19 */;

const jsx = Fragment.jsx;

export function NavigationIndependentTree(children) {
  children = children.children;
  const Provider = _mod1547.NavigationRouteContext.Provider;
  const Provider2 = react2.NavigationContext.Provider;
  const Provider3 = react3.NavigationFocusedRouteStateContext.Provider;
  const Provider4 = _mod1548.IsFocusedContext.Provider;
  return <Provider value="t">{0}</Provider>;
}
