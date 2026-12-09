// Module ID: 20443
// Function ID: 20444
// Name: AppMagnifierSpotIllustration
// Dependencies: [19, 21, 20444, 20445, 20446, 6900, 5904, 2]
// Exports: AppMagnifierSpotIllustration

// Module 20443 (AppMagnifierSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 6900 */;
import _modDef20444 from "module_20444" /* 20444 */;
import _modDef20445 from "module_20445" /* 20445 */;
import _modDef20446 from "module_20446" /* 20446 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20444 };
obj[1] = obj2;
let obj3 = { uri: _modDef20445 };
obj[2] = obj3;
obj[3] = { uri: _modDef20446 };
({ uri: _modDef20446 });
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
