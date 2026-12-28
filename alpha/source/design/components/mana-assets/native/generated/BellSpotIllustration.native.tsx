// Module ID: 15730
// Function ID: 15731
// Name: BellSpotIllustration
// Dependencies: [19, 21, 15731, 15732, 15733, 7122, 6121, 2]

// Module 15730 (BellSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef15731 from "module_15731" /* 15731 */;
import _modDef15732 from "module_15732" /* 15732 */;
import _modDef15733 from "module_15733" /* 15733 */;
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
let obj2 = { uri: _modDef15731 };
obj[1] = obj2;
let obj3 = { uri: _modDef15732 };
obj[2] = obj3;
obj[3] = { uri: _modDef15733 };
BellSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef15733 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/BellSpotIllustration.native.tsx");

export { BellSpotIllustration };
