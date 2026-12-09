// Module ID: 1927
// Function ID: 1928
// Name: SharedTransitionBoundary
// Dependencies: [17, 21, 1928]
// Exports: SharedTransitionBoundary

// Module 1927 (SharedTransitionBoundary)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import react_nativeDefault from "react-native" /* 1928 */;

const StyleSheet = react_native.StyleSheet;
const jsx = Fragment.jsx;
const contents = StyleSheet.create({ contents: { overflow: "visible", display: "contents" } });

export function SharedTransitionBoundary(arg0) {
  let children;
  let isActive;
  ({ isActive, children } = arg0);
  return jsx(react_nativeDefault, { style: contents.contents, isActive, pointerEvents: "box-none", children });
}
