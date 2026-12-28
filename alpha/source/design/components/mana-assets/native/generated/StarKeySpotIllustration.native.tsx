// Module ID: 21281
// Function ID: 21282
// Name: StarKeySpotIllustration
// Dependencies: [19, 21, 21282, 21283, 21284, 7122, 6121, 2]

// Module 21281 (StarKeySpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef21282 from "module_21282" /* 21282 */;
import _modDef21283 from "module_21283" /* 21283 */;
import _modDef21284 from "module_21284" /* 21284 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class StarKeySpotIllustration {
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
let obj2 = { uri: _modDef21282 };
obj[1] = obj2;
let obj3 = { uri: _modDef21283 };
obj[2] = obj3;
obj[3] = { uri: _modDef21284 };
StarKeySpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef21284 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/StarKeySpotIllustration.native.tsx");

export { StarKeySpotIllustration };
