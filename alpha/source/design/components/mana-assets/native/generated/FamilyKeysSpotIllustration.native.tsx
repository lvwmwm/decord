// Module ID: 20685
// Function ID: 20686
// Name: FamilyKeysSpotIllustration
// Dependencies: [19, 21, 20686, 20687, 20688, 7024, 6023, 2]

// Module 20685 (FamilyKeysSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7024 */;
import _modDef20686 from "module_20686" /* 20686 */;
import _modDef20687 from "module_20687" /* 20687 */;
import _modDef20688 from "module_20688" /* 20688 */;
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
let obj2 = { uri: _modDef20686 };
obj[1] = obj2;
let obj3 = { uri: _modDef20687 };
obj[2] = obj3;
obj[3] = { uri: _modDef20688 };
FamilyKeysSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef20688 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/FamilyKeysSpotIllustration.native.tsx");

export { FamilyKeysSpotIllustration };
