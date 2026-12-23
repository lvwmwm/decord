// Module ID: 17598
// Function ID: 17599
// Name: BountiesPosterSpotIllustration
// Dependencies: [19, 21, 17599, 17600, 17601, 7122, 6121, 2]

// Module 17598 (BountiesPosterSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef17599 from "module_17599" /* 17599 */;
import _modDef17600 from "module_17600" /* 17600 */;
import _modDef17601 from "module_17601" /* 17601 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class BountiesPosterSpotIllustration {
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
let obj2 = { uri: _modDef17599 };
obj[1] = obj2;
let obj3 = { uri: _modDef17600 };
obj[2] = obj3;
obj[3] = { uri: _modDef17601 };
BountiesPosterSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef17601 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/BountiesPosterSpotIllustration.native.tsx");

export { BountiesPosterSpotIllustration };
