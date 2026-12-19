// Module ID: 7020
// Function ID: 7021
// Name: TrafficConeSpotIllustration
// Dependencies: [19, 21, 7021, 7022, 7023, 7024, 6023, 2]

// Module 7020 (TrafficConeSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import _modDef7021 from "module_7021" /* 7021 */;
import _modDef7022 from "module_7022" /* 7022 */;
import _modDef7023 from "module_7023" /* 7023 */;
import react_native from "react-native" /* 7024 */;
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
let obj2 = { uri: _modDef7021 };
obj[1] = obj2;
let obj3 = { uri: _modDef7022 };
obj[2] = obj3;
obj[3] = { uri: _modDef7023 };
TrafficConeSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef7023 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/TrafficConeSpotIllustration.native.tsx");

export { TrafficConeSpotIllustration };
