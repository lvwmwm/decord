// Module ID: 12174
// Function ID: 12175
// Name: SafetyBookletSpotIllustration
// Dependencies: [19, 21, 12175, 12176, 12177, 7120, 6119, 2]

// Module 12174 (SafetyBookletSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7120 */;
import _modDef12175 from "module_12175" /* 12175 */;
import _modDef12176 from "module_12176" /* 12176 */;
import _modDef12177 from "module_12177" /* 12177 */;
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
let obj2 = { uri: _modDef12175 };
obj[1] = obj2;
let obj3 = { uri: _modDef12176 };
obj[2] = obj3;
obj[3] = { uri: _modDef12177 };
SafetyBookletSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef12177 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/SafetyBookletSpotIllustration.native.tsx");

export { SafetyBookletSpotIllustration };
