// Module ID: 12240
// Function ID: 12241
// Name: WumpusCouchSpotIllustration
// Dependencies: [19, 21, 12241, 12242, 12243, 7123, 6122, 2]

// Module 12240 (WumpusCouchSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7123 */;
import _modDef12241 from "module_12241" /* 12241 */;
import _modDef12242 from "module_12242" /* 12242 */;
import _modDef12243 from "module_12243" /* 12243 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class WumpusCouchSpotIllustration {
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
let obj2 = { uri: _modDef12241 };
obj[1] = obj2;
let obj3 = { uri: _modDef12242 };
obj[2] = obj3;
obj[3] = { uri: _modDef12243 };
WumpusCouchSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef12243 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/WumpusCouchSpotIllustration.native.tsx");

export { WumpusCouchSpotIllustration };
