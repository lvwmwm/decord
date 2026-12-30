// Module ID: 14702
// Function ID: 14703
// Name: TreasureChestBannerSpotIllustration
// Dependencies: [19, 21, 14703, 14704, 14705, 7123, 6122, 2]

// Module 14702 (TreasureChestBannerSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7123 */;
import _modDef14703 from "module_14703" /* 14703 */;
import _modDef14704 from "module_14704" /* 14704 */;
import _modDef14705 from "module_14705" /* 14705 */;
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
let obj2 = { uri: _modDef14703 };
obj[1] = obj2;
let obj3 = { uri: _modDef14704 };
obj[2] = obj3;
obj[3] = { uri: _modDef14705 };
TreasureChestBannerSpotIllustration.asset = { kind: "illustration", width: 173, height: 138 };
({ uri: _modDef14705 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/TreasureChestBannerSpotIllustration.native.tsx");

export { TreasureChestBannerSpotIllustration };
