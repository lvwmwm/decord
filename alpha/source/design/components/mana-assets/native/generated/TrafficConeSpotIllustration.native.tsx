// Module ID: 7023
// Function ID: 7024
// Name: TrafficConeSpotIllustration
// Dependencies: [19, 21, 7024, 7025, 7026, 7027, 6027, 2]
// Exports: TrafficConeSpotIllustration

// Module 7023 (TrafficConeSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import _modDef7024 from "module_7024" /* 7024 */;
import _modDef7025 from "module_7025" /* 7025 */;
import _modDef7026 from "module_7026" /* 7026 */;
import react_native from "react-native" /* 7027 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef7024 };
obj[1] = obj2;
let obj3 = { uri: _modDef7025 };
obj[2] = obj3;
obj[3] = { uri: _modDef7026 };
({ uri: _modDef7026 });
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
