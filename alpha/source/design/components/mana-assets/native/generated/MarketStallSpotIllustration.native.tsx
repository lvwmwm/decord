// Module ID: 21277
// Function ID: 21278
// Name: MarketStallSpotIllustration
// Dependencies: [19, 21, 21278, 21279, 21280, 7122, 6121, 2]

// Module 21277 (MarketStallSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef21278 from "module_21278" /* 21278 */;
import _modDef21279 from "module_21279" /* 21279 */;
import _modDef21280 from "module_21280" /* 21280 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class MarketStallSpotIllustration {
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
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef21278 };
obj[1] = obj2;
let obj3 = { uri: _modDef21279 };
obj[2] = obj3;
obj[3] = { uri: _modDef21280 };
MarketStallSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef21280 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/MarketStallSpotIllustration.native.tsx");

export { MarketStallSpotIllustration };
