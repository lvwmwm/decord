// Module ID: 12966
// Function ID: 12967
// Name: EnvelopeSpotIllustration
// Dependencies: [19, 21, 12967, 12968, 12969, 7024, 6023, 2]

// Module 12966 (EnvelopeSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7024 */;
import _modDef12967 from "module_12967" /* 12967 */;
import _modDef12968 from "module_12968" /* 12968 */;
import _modDef12969 from "module_12969" /* 12969 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class EnvelopeSpotIllustration {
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
let obj2 = { uri: _modDef12967 };
obj[1] = obj2;
let obj3 = { uri: _modDef12968 };
obj[2] = obj3;
obj[3] = { uri: _modDef12969 };
EnvelopeSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef12969 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/EnvelopeSpotIllustration.native.tsx");

export { EnvelopeSpotIllustration };
