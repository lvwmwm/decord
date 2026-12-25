// Module ID: 15694
// Function ID: 15695
// Name: QrSuccessSpotIllustration
// Dependencies: [19, 21, 15695, 15696, 15697, 7122, 6121, 2]

// Module 15694 (QrSuccessSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef15695 from "module_15695" /* 15695 */;
import _modDef15696 from "module_15696" /* 15696 */;
import _modDef15697 from "module_15697" /* 15697 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class QrSuccessSpotIllustration {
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
let obj2 = { uri: _modDef15695 };
obj[1] = obj2;
let obj3 = { uri: _modDef15696 };
obj[2] = obj3;
obj[3] = { uri: _modDef15697 };
QrSuccessSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef15697 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/QrSuccessSpotIllustration.native.tsx");

export { QrSuccessSpotIllustration };
