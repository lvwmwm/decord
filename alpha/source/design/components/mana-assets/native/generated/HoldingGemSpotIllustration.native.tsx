// Module ID: 15500
// Function ID: 15501
// Name: HoldingGemSpotIllustration
// Dependencies: [19, 21, 15501, 15502, 15503, 7024, 6023, 2]

// Module 15500 (HoldingGemSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7024 */;
import _modDef15501 from "module_15501" /* 15501 */;
import _modDef15502 from "module_15502" /* 15502 */;
import _modDef15503 from "module_15503" /* 15503 */;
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
let obj2 = { uri: _modDef15501 };
obj[1] = obj2;
let obj3 = { uri: _modDef15502 };
obj[2] = obj3;
obj[3] = { uri: _modDef15503 };
HoldingGemSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef15503 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/HoldingGemSpotIllustration.native.tsx");

export { HoldingGemSpotIllustration };
