// Module ID: 14695
// Function ID: 14696
// Name: ExperimentalJoinStreamAbstractUI
// Dependencies: [19, 21, 14696, 14697, 14698, 7042, 6042, 2]
// Exports: ExperimentalJoinStreamAbstractUI

// Module 14695 (ExperimentalJoinStreamAbstractUI)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7042 */;
import _modDef14696 from "module_14696" /* 14696 */;
import _modDef14697 from "module_14697" /* 14697 */;
import _modDef14698 from "module_14698" /* 14698 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14696 };
obj[1] = obj2;
let obj3 = { uri: _modDef14697 };
obj[2] = obj3;
obj[3] = { uri: _modDef14698 };
({ uri: _modDef14698 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ExperimentalJoinStreamAbstractUI.native.tsx");

export function ExperimentalJoinStreamAbstractUI(width) {
  let accessibilityLabel;
  let accessible;
  let obj2;
  let obj3;
  let resizeMode;
  width = width.width;
  const height = width.height;
  let num = width.scale;
  ({ accessible, accessibilityLabel, resizeMode } = width);
  if (num === undefined) {
    num = 1;
  }
  const items = [width, height, num];
  const memo = react.useMemo(() => {
    size = { width, height, scale: num, intrinsicWidth: 360, intrinsicHeight: 202 };
    obj = react_native;
    return obj.getAssetSizeStyle(size);
  }, items);
  obj = { fadeDuration: 0, source: obj2.getAssetSource(obj), style: memo, accessible, accessibilityLabel, resizeMode: obj3.getAssetResizeMode(resizeMode) };
  height(num[6]);
  obj2 = width(num[5]);
  obj3 = width(num[5]);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={obj3.getAssetResizeMode(resizeMode)} />;
}
