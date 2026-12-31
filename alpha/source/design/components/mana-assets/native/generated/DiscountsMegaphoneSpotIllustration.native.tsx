// Module ID: 15432
// Function ID: 15433
// Name: DiscountsMegaphoneSpotIllustration
// Dependencies: [19, 21, 15433, 15434, 15435, 7123, 6122, 2]

// Module 15432 (DiscountsMegaphoneSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7123 */;
import _modDef15433 from "module_15433" /* 15433 */;
import _modDef15434 from "module_15434" /* 15434 */;
import _modDef15435 from "module_15435" /* 15435 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class DiscountsMegaphoneSpotIllustration {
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
let obj2 = { uri: _modDef15433 };
obj[1] = obj2;
let obj3 = { uri: _modDef15434 };
obj[2] = obj3;
obj[3] = { uri: _modDef15435 };
DiscountsMegaphoneSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef15435 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/DiscountsMegaphoneSpotIllustration.native.tsx");

export { DiscountsMegaphoneSpotIllustration };
