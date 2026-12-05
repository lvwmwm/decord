// Module ID: 6922
// Function ID: 6923
// Name: TrafficConeSpotIllustration
// Dependencies: [19, 21, 6923, 6924, 6925, 6926, 5930, 2]
// Exports: TrafficConeSpotIllustration

// Module 6922 (TrafficConeSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import _modDef6923 from "module_6923" /* 6923 */;
import _modDef6924 from "module_6924" /* 6924 */;
import _modDef6925 from "module_6925" /* 6925 */;
import react_native from "react-native" /* 6926 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef6923 };
obj[1] = obj2;
let obj3 = { uri: _modDef6924 };
obj[2] = obj3;
obj[3] = { uri: _modDef6925 };
({ uri: _modDef6925 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/TrafficConeSpotIllustration.native.tsx");

export function TrafficConeSpotIllustration(width) {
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
