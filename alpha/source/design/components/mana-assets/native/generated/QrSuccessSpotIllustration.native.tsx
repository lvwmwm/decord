// Module ID: 15701
// Function ID: 15702
// Name: QrSuccessSpotIllustration
// Dependencies: [19, 21, 15702, 15703, 15704, 7122, 6121, 2]

// Module 15701 (QrSuccessSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef15702 from "module_15702" /* 15702 */;
import _modDef15703 from "module_15703" /* 15703 */;
import _modDef15704 from "module_15704" /* 15704 */;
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
let obj2 = { uri: _modDef15702 };
obj[1] = obj2;
let obj3 = { uri: _modDef15703 };
obj[2] = obj3;
obj[3] = { uri: _modDef15704 };
QrSuccessSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef15704 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/QrSuccessSpotIllustration.native.tsx");

export { QrSuccessSpotIllustration };
