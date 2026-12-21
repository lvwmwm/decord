// Module ID: 15651
// Function ID: 15652
// Name: LanternSpotIllustration
// Dependencies: [19, 21, 15652, 15653, 15654, 7024, 6023, 2]

// Module 15651 (LanternSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7024 */;
import _modDef15652 from "module_15652" /* 15652 */;
import _modDef15653 from "module_15653" /* 15653 */;
import _modDef15654 from "module_15654" /* 15654 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class LanternSpotIllustration {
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
let obj2 = { uri: _modDef15652 };
obj[1] = obj2;
let obj3 = { uri: _modDef15653 };
obj[2] = obj3;
obj[3] = { uri: _modDef15654 };
LanternSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef15654 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/LanternSpotIllustration.native.tsx");

export { LanternSpotIllustration };
