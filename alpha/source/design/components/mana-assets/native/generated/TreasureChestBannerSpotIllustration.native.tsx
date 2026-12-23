// Module ID: 14605
// Function ID: 14606
// Name: TreasureChestBannerSpotIllustration
// Dependencies: [19, 21, 14606, 14607, 14608, 7120, 6119, 2]

// Module 14605 (TreasureChestBannerSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7120 */;
import _modDef14606 from "module_14606" /* 14606 */;
import _modDef14607 from "module_14607" /* 14607 */;
import _modDef14608 from "module_14608" /* 14608 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class TreasureChestBannerSpotIllustration {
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
      size = { width, height, scale: num, intrinsicWidth: 173, intrinsicHeight: 138 };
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
let obj2 = { uri: _modDef14606 };
obj[1] = obj2;
let obj3 = { uri: _modDef14607 };
obj[2] = obj3;
obj[3] = { uri: _modDef14608 };
TreasureChestBannerSpotIllustration.asset = { kind: "illustration", width: 173, height: 138 };
({ uri: _modDef14608 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/TreasureChestBannerSpotIllustration.native.tsx");

export { TreasureChestBannerSpotIllustration };
