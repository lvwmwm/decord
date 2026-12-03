// Module ID: 20561
// Function ID: 20562
// Name: AppMagnifierSpotIllustration
// Dependencies: [19, 21, 20562, 20563, 20564, 6859, 5866, 2]
// Exports: AppMagnifierSpotIllustration

// Module 20561 (AppMagnifierSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 6859 */;
import _modDef20562 from "module_20562" /* 20562 */;
import _modDef20563 from "module_20563" /* 20563 */;
import _modDef20564 from "module_20564" /* 20564 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20562 };
obj[1] = obj2;
let obj3 = { uri: _modDef20563 };
obj[2] = obj3;
obj[3] = { uri: _modDef20564 };
({ uri: _modDef20564 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/AppMagnifierSpotIllustration.native.tsx");

export function AppMagnifierSpotIllustration(width) {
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
    size = { width, height, scale: num, intrinsicWidth: 288, intrinsicHeight: 162 };
    obj = react_native;
    return obj.getAssetSizeStyle(size);
  }, items);
  obj = { fadeDuration: 0, source: obj2.getAssetSource(obj), style: memo, accessible, accessibilityLabel, resizeMode: obj3.getAssetResizeMode(resizeMode) };
  height(num[6]);
  obj2 = width(num[5]);
  obj3 = width(num[5]);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={obj3.getAssetResizeMode(resizeMode)} />;
}
