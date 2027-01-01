// Module ID: 16414
// Function ID: 16415
// Name: BumpingFistsSpotIllustration
// Dependencies: [19, 21, 16415, 16416, 16417, 7123, 6122, 2]

// Module 16414 (BumpingFistsSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7123 */;
import _modDef16415 from "module_16415" /* 16415 */;
import _modDef16416 from "module_16416" /* 16416 */;
import _modDef16417 from "module_16417" /* 16417 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class BumpingFistsSpotIllustration {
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
let obj2 = { uri: _modDef16415 };
obj[1] = obj2;
let obj3 = { uri: _modDef16416 };
obj[2] = obj3;
obj[3] = { uri: _modDef16417 };
BumpingFistsSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef16417 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/BumpingFistsSpotIllustration.native.tsx");

export { BumpingFistsSpotIllustration };
