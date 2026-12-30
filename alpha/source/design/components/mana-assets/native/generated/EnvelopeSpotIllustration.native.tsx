// Module ID: 13185
// Function ID: 13186
// Name: EnvelopeSpotIllustration
// Dependencies: [19, 21, 13186, 13187, 13188, 7123, 6122, 2]

// Module 13185 (EnvelopeSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7123 */;
import _modDef13186 from "module_13186" /* 13186 */;
import _modDef13187 from "module_13187" /* 13187 */;
import _modDef13188 from "module_13188" /* 13188 */;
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
let obj2 = { uri: _modDef13186 };
obj[1] = obj2;
let obj3 = { uri: _modDef13187 };
obj[2] = obj3;
obj[3] = { uri: _modDef13188 };
EnvelopeSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef13188 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/EnvelopeSpotIllustration.native.tsx");

export { EnvelopeSpotIllustration };
