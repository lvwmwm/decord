// Module ID: 16400
// Function ID: 16401
// Name: BumpingFistsSpotIllustration
// Dependencies: [19, 21, 16401, 16402, 16403, 7123, 6122, 2]

// Module 16400 (BumpingFistsSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7123 */;
import _modDef16401 from "module_16401" /* 16401 */;
import _modDef16402 from "module_16402" /* 16402 */;
import _modDef16403 from "module_16403" /* 16403 */;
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
let obj2 = { uri: _modDef16401 };
obj[1] = obj2;
let obj3 = { uri: _modDef16402 };
obj[2] = obj3;
obj[3] = { uri: _modDef16403 };
BumpingFistsSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef16403 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/BumpingFistsSpotIllustration.native.tsx");

export { BumpingFistsSpotIllustration };
