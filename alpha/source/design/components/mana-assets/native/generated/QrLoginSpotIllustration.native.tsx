// Module ID: 15678
// Function ID: 15679
// Name: QrLoginSpotIllustration
// Dependencies: [19, 21, 15679, 15680, 15681, 7122, 6121, 2]

// Module 15678 (QrLoginSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef15679 from "module_15679" /* 15679 */;
import _modDef15680 from "module_15680" /* 15680 */;
import _modDef15681 from "module_15681" /* 15681 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class QrLoginSpotIllustration {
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
let obj2 = { uri: _modDef15679 };
obj[1] = obj2;
let obj3 = { uri: _modDef15680 };
obj[2] = obj3;
obj[3] = { uri: _modDef15681 };
QrLoginSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef15681 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/QrLoginSpotIllustration.native.tsx");

export { QrLoginSpotIllustration };
