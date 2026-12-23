// Module ID: 15624
// Function ID: 15625
// Name: HoldingGemSpotIllustration
// Dependencies: [19, 21, 15625, 15626, 15627, 7120, 6119, 2]

// Module 15624 (HoldingGemSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7120 */;
import _modDef15625 from "module_15625" /* 15625 */;
import _modDef15626 from "module_15626" /* 15626 */;
import _modDef15627 from "module_15627" /* 15627 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class HoldingGemSpotIllustration {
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
let obj2 = { uri: _modDef15625 };
obj[1] = obj2;
let obj3 = { uri: _modDef15626 };
obj[2] = obj3;
obj[3] = { uri: _modDef15627 };
HoldingGemSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef15627 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/HoldingGemSpotIllustration.native.tsx");

export { HoldingGemSpotIllustration };
