// Module ID: 8268
// Function ID: 8269
// Name: AgeVerificationSpotIllustration
// Dependencies: [19, 21, 8269, 8270, 8271, 7122, 6121, 2]

// Module 8268 (AgeVerificationSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef8269 from "module_8269" /* 8269 */;
import _modDef8270 from "module_8270" /* 8270 */;
import _modDef8271 from "module_8271" /* 8271 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class AgeVerificationSpotIllustration {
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
let obj2 = { uri: _modDef8269 };
obj[1] = obj2;
let obj3 = { uri: _modDef8270 };
obj[2] = obj3;
obj[3] = { uri: _modDef8271 };
AgeVerificationSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef8271 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/AgeVerificationSpotIllustration.native.tsx");

export { AgeVerificationSpotIllustration };
