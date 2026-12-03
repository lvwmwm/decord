// Module ID: 9430
// Function ID: 9431
// Name: NitroCoinSpotIllustration
// Dependencies: [19, 21, 9431, 9432, 9433, 6859, 5866, 2]
// Exports: NitroCoinSpotIllustration

// Module 9430 (NitroCoinSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 6859 */;
import _modDef9431 from "module_9431" /* 9431 */;
import _modDef9432 from "module_9432" /* 9432 */;
import _modDef9433 from "module_9433" /* 9433 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef9431 };
obj[1] = obj2;
let obj3 = { uri: _modDef9432 };
obj[2] = obj3;
obj[3] = { uri: _modDef9433 };
({ uri: _modDef9433 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/NitroCoinSpotIllustration.native.tsx");

export function NitroCoinSpotIllustration(width) {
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
    size = { width, height, scale: num, intrinsicWidth: 288, intrinsicHeight: 192 };
    obj = react_native;
    return obj.getAssetSizeStyle(size);
  }, items);
  obj = { fadeDuration: 0, source: obj2.getAssetSource(obj), style: memo, accessible, accessibilityLabel, resizeMode: obj3.getAssetResizeMode(resizeMode) };
  height(num[6]);
  obj2 = width(num[5]);
  obj3 = width(num[5]);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={obj3.getAssetResizeMode(resizeMode)} />;
}
