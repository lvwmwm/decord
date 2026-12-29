// Module ID: 14297
// Function ID: 14298
// Name: InkQuillSpotIllustration
// Dependencies: [19, 21, 14298, 14299, 14300, 7123, 6122, 2]

// Module 14297 (InkQuillSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7123 */;
import _modDef14298 from "module_14298" /* 14298 */;
import _modDef14299 from "module_14299" /* 14299 */;
import _modDef14300 from "module_14300" /* 14300 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class InkQuillSpotIllustration {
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
let obj2 = { uri: _modDef14298 };
obj[1] = obj2;
let obj3 = { uri: _modDef14299 };
obj[2] = obj3;
obj[3] = { uri: _modDef14300 };
InkQuillSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef14300 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/InkQuillSpotIllustration.native.tsx");

export { InkQuillSpotIllustration };
