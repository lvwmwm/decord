// Module ID: 17710
// Function ID: 17711
// Name: WumpusCouchSpotIllustration
// Dependencies: [19, 21, 17711, 17712, 17713, 7122, 6121, 2]

// Module 17710 (WumpusCouchSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef17711 from "module_17711" /* 17711 */;
import _modDef17712 from "module_17712" /* 17712 */;
import _modDef17713 from "module_17713" /* 17713 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class WumpusCouchSpotIllustration {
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
let obj2 = { uri: _modDef17711 };
obj[1] = obj2;
let obj3 = { uri: _modDef17712 };
obj[2] = obj3;
obj[3] = { uri: _modDef17713 };
WumpusCouchSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef17713 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/WumpusCouchSpotIllustration.native.tsx");

export { WumpusCouchSpotIllustration };
