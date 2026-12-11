// Module ID: 7405
// Function ID: 7406
// Name: NavigatorGradientContext
// Dependencies: [19, 21, 6886, 2]
// Exports: NavigatorGradientProvider

// Module 7405 (NavigatorGradientContext)
import Fragment from "Fragment" /* 21 */;
import _mod6886 from "module_6886" /* 6886 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const context = react.createContext(undefined);
const result = size.fileFinishedImporting("design/components/Navigator/native/NavigatorGradientContext.native.tsx");

export const NavigatorGradientContext = context;
export function NavigatorGradientProvider(color) {
  color = color.color;
  const children = color.children;
  const obj = _mod6886;
  const headerHeight = obj.useHeaderHeight();
  const items = [color, headerHeight];
  return <context.Provider value={react.useMemo(() => ({ color, headerHeight }), items)}>{children}</context.Provider>;
}
