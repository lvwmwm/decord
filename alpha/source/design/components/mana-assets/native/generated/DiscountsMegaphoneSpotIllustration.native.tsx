// Module ID: 15330
// Function ID: 15331
// Name: DiscountsMegaphoneSpotIllustration
// Dependencies: [19, 21, 15331, 15332, 15333, 7123, 6122, 2]

// Module 15330 (DiscountsMegaphoneSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7123 */;
import _modDef15331 from "module_15331" /* 15331 */;
import _modDef15332 from "module_15332" /* 15332 */;
import _modDef15333 from "module_15333" /* 15333 */;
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
let obj2 = { uri: _modDef15331 };
obj[1] = obj2;
let obj3 = { uri: _modDef15332 };
obj[2] = obj3;
obj[3] = { uri: _modDef15333 };
DiscountsMegaphoneSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef15333 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/DiscountsMegaphoneSpotIllustration.native.tsx");

export { DiscountsMegaphoneSpotIllustration };
