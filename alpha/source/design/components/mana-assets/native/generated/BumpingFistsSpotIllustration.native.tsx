// Module ID: 16114
// Function ID: 16115
// Name: BumpingFistsSpotIllustration
// Dependencies: [19, 21, 16115, 16116, 16117, 7024, 6023, 2]

// Module 16114 (BumpingFistsSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7024 */;
import _modDef16115 from "module_16115" /* 16115 */;
import _modDef16116 from "module_16116" /* 16116 */;
import _modDef16117 from "module_16117" /* 16117 */;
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
let obj2 = { uri: _modDef16115 };
obj[1] = obj2;
let obj3 = { uri: _modDef16116 };
obj[2] = obj3;
obj[3] = { uri: _modDef16117 };
BumpingFistsSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef16117 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/BumpingFistsSpotIllustration.native.tsx");

export { BumpingFistsSpotIllustration };
