// Module ID: 9624
// Function ID: 9625
// Name: NitroCoinStackSpotIllustration
// Dependencies: [19, 21, 9625, 9626, 9627, 7024, 6023, 2]

// Module 9624 (NitroCoinStackSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7024 */;
import _modDef9625 from "module_9625" /* 9625 */;
import _modDef9626 from "module_9626" /* 9626 */;
import _modDef9627 from "module_9627" /* 9627 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class NitroCoinStackSpotIllustration {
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
let obj2 = { uri: _modDef9625 };
obj[1] = obj2;
let obj3 = { uri: _modDef9626 };
obj[2] = obj3;
obj[3] = { uri: _modDef9627 };
NitroCoinStackSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef9627 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/NitroCoinStackSpotIllustration.native.tsx");

export { NitroCoinStackSpotIllustration };
