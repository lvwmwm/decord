// Module ID: 12630
// Function ID: 12631
// Name: HighFiveSpotIllustration
// Dependencies: [19, 21, 12631, 12632, 12633, 7024, 6023, 2]

// Module 12630 (HighFiveSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7024 */;
import _modDef12631 from "module_12631" /* 12631 */;
import _modDef12632 from "module_12632" /* 12632 */;
import _modDef12633 from "module_12633" /* 12633 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class HighFiveSpotIllustration {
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
let obj2 = { uri: _modDef12631 };
obj[1] = obj2;
let obj3 = { uri: _modDef12632 };
obj[2] = obj3;
obj[3] = { uri: _modDef12633 };
HighFiveSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef12633 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/HighFiveSpotIllustration.native.tsx");

export { HighFiveSpotIllustration };
