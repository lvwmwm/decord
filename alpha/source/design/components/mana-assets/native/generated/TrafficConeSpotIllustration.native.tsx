// Module ID: 7118
// Function ID: 7119
// Name: TrafficConeSpotIllustration
// Dependencies: [19, 21, 7119, 7120, 7121, 7122, 6121, 2]

// Module 7118 (TrafficConeSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import _modDef7119 from "module_7119" /* 7119 */;
import _modDef7120 from "module_7120" /* 7120 */;
import _modDef7121 from "module_7121" /* 7121 */;
import react_native from "react-native" /* 7122 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class TrafficConeSpotIllustration {
  constructor(width) {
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
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef7119 };
obj[1] = obj2;
let obj3 = { uri: _modDef7120 };
obj[2] = obj3;
obj[3] = { uri: _modDef7121 };
TrafficConeSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef7121 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/TrafficConeSpotIllustration.native.tsx");

export { TrafficConeSpotIllustration };
