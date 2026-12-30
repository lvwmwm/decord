// Module ID: 21308
// Function ID: 21309
// Name: CoinsAndBagSpotIllustration
// Dependencies: [19, 21, 21309, 21310, 21311, 7123, 6122, 2]

// Module 21308 (CoinsAndBagSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7123 */;
import _modDef21309 from "module_21309" /* 21309 */;
import _modDef21310 from "module_21310" /* 21310 */;
import _modDef21311 from "module_21311" /* 21311 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class CoinsAndBagSpotIllustration {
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
let obj2 = { uri: _modDef21309 };
obj[1] = obj2;
let obj3 = { uri: _modDef21310 };
obj[2] = obj3;
obj[3] = { uri: _modDef21311 };
CoinsAndBagSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef21311 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/CoinsAndBagSpotIllustration.native.tsx");

export { CoinsAndBagSpotIllustration };
