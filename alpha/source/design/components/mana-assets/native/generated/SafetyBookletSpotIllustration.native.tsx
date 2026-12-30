// Module ID: 12280
// Function ID: 12281
// Name: SafetyBookletSpotIllustration
// Dependencies: [19, 21, 12281, 12282, 12283, 7123, 6122, 2]

// Module 12280 (SafetyBookletSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7123 */;
import _modDef12281 from "module_12281" /* 12281 */;
import _modDef12282 from "module_12282" /* 12282 */;
import _modDef12283 from "module_12283" /* 12283 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class SafetyBookletSpotIllustration {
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
let obj2 = { uri: _modDef12281 };
obj[1] = obj2;
let obj3 = { uri: _modDef12282 };
obj[2] = obj3;
obj[3] = { uri: _modDef12283 };
SafetyBookletSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef12283 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/SafetyBookletSpotIllustration.native.tsx");

export { SafetyBookletSpotIllustration };
