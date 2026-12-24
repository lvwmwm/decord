// Module ID: 20811
// Function ID: 20812
// Name: FamilyKeysSpotIllustration
// Dependencies: [19, 21, 20812, 20813, 20814, 7120, 6119, 2]

// Module 20811 (FamilyKeysSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7120 */;
import _modDef20812 from "module_20812" /* 20812 */;
import _modDef20813 from "module_20813" /* 20813 */;
import _modDef20814 from "module_20814" /* 20814 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class FamilyKeysSpotIllustration {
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
let obj2 = { uri: _modDef20812 };
obj[1] = obj2;
let obj3 = { uri: _modDef20813 };
obj[2] = obj3;
obj[3] = { uri: _modDef20814 };
FamilyKeysSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef20814 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/FamilyKeysSpotIllustration.native.tsx");

export { FamilyKeysSpotIllustration };
