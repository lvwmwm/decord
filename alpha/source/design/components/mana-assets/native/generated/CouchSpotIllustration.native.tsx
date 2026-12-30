// Module ID: 14769
// Function ID: 14770
// Name: CouchSpotIllustration
// Dependencies: [19, 21, 14770, 14771, 14772, 7123, 6122, 2]

// Module 14769 (CouchSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7123 */;
import _modDef14770 from "module_14770" /* 14770 */;
import _modDef14771 from "module_14771" /* 14771 */;
import _modDef14772 from "module_14772" /* 14772 */;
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
let obj2 = { uri: _modDef14770 };
obj[1] = obj2;
let obj3 = { uri: _modDef14771 };
obj[2] = obj3;
obj[3] = { uri: _modDef14772 };
CouchSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef14772 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/CouchSpotIllustration.native.tsx");

export { CouchSpotIllustration };
