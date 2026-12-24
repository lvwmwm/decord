// Module ID: 14473
// Function ID: 14474
// Name: FistBumpSpotIllustration
// Dependencies: [19, 21, 14474, 14475, 14476, 7120, 6119, 2]

// Module 14473 (FistBumpSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7120 */;
import _modDef14474 from "module_14474" /* 14474 */;
import _modDef14475 from "module_14475" /* 14475 */;
import _modDef14476 from "module_14476" /* 14476 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class FistBumpSpotIllustration {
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
let obj2 = { uri: _modDef14474 };
obj[1] = obj2;
let obj3 = { uri: _modDef14475 };
obj[2] = obj3;
obj[3] = { uri: _modDef14476 };
FistBumpSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef14476 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/FistBumpSpotIllustration.native.tsx");

export { FistBumpSpotIllustration };
