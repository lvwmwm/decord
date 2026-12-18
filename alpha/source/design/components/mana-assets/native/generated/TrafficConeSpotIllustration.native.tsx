// Module ID: 7048
// Function ID: 7049
// Name: TrafficConeSpotIllustration
// Dependencies: [19, 21, 7049, 7050, 7051, 7052, 6051, 2]
// Exports: TrafficConeSpotIllustration

// Module 7048 (TrafficConeSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import _modDef7049 from "module_7049" /* 7049 */;
import _modDef7050 from "module_7050" /* 7050 */;
import _modDef7051 from "module_7051" /* 7051 */;
import react_native from "react-native" /* 7052 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef7049 };
obj[1] = obj2;
let obj3 = { uri: _modDef7050 };
obj[2] = obj3;
obj[3] = { uri: _modDef7051 };
({ uri: _modDef7051 });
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
