// Module ID: 7411
// Function ID: 7412
// Name: NavigatorGradientContext
// Dependencies: [19, 21, 6892, 2]
// Exports: NavigatorGradientProvider

// Module 7411 (NavigatorGradientContext)
import Fragment from "Fragment" /* 21 */;
import _mod6892 from "module_6892" /* 6892 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const context = react.createContext(undefined);
const result = size.fileFinishedImporting("design/components/Navigator/native/NavigatorGradientContext.native.tsx");

export const NavigatorGradientContext = context;
export function NavigatorGradientProvider(color) {
  color = color.color;
  const children = color.children;
  const obj = _mod6892;
  const headerHeight = obj.useHeaderHeight();
  const items = [color, headerHeight];
  return <context.Provider value={react.useMemo(() => ({ color, headerHeight }), items)}>{children}</context.Provider>;
}
