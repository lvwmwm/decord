// Module ID: 15886
// Function ID: 15887
// Name: BellSpotIllustration
// Dependencies: [19, 21, 15887, 15888, 15889, 7123, 6122, 2]

// Module 15886 (BellSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7123 */;
import _modDef15887 from "module_15887" /* 15887 */;
import _modDef15888 from "module_15888" /* 15888 */;
import _modDef15889 from "module_15889" /* 15889 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class BellSpotIllustration {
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
let obj2 = { uri: _modDef15887 };
obj[1] = obj2;
let obj3 = { uri: _modDef15888 };
obj[2] = obj3;
obj[3] = { uri: _modDef15889 };
BellSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef15889 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/BellSpotIllustration.native.tsx");

export { BellSpotIllustration };
