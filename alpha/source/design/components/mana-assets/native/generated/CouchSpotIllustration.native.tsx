// Module ID: 14672
// Function ID: 14673
// Name: CouchSpotIllustration
// Dependencies: [19, 21, 14673, 14674, 14675, 7120, 6119, 2]

// Module 14672 (CouchSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7120 */;
import _modDef14673 from "module_14673" /* 14673 */;
import _modDef14674 from "module_14674" /* 14674 */;
import _modDef14675 from "module_14675" /* 14675 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class CouchSpotIllustration {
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
let obj2 = { uri: _modDef14673 };
obj[1] = obj2;
let obj3 = { uri: _modDef14674 };
obj[2] = obj3;
obj[3] = { uri: _modDef14675 };
CouchSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef14675 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/CouchSpotIllustration.native.tsx");

export { CouchSpotIllustration };
