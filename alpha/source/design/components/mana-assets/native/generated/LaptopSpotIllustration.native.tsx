// Module ID: 14684
// Function ID: 14685
// Name: LaptopSpotIllustration
// Dependencies: [19, 21, 14685, 14686, 14687, 7123, 6122, 2]

// Module 14684 (LaptopSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7123 */;
import _modDef14685 from "module_14685" /* 14685 */;
import _modDef14686 from "module_14686" /* 14686 */;
import _modDef14687 from "module_14687" /* 14687 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class LaptopSpotIllustration {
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
let obj2 = { uri: _modDef14685 };
obj[1] = obj2;
let obj3 = { uri: _modDef14686 };
obj[2] = obj3;
obj[3] = { uri: _modDef14687 };
LaptopSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef14687 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/LaptopSpotIllustration.native.tsx");

export { LaptopSpotIllustration };
