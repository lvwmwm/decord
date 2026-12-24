// Module ID: 14616
// Function ID: 14617
// Name: TreasureChestBannerSpotIllustration
// Dependencies: [19, 21, 14617, 14618, 14619, 7122, 6121, 2]

// Module 14616 (TreasureChestBannerSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef14617 from "module_14617" /* 14617 */;
import _modDef14618 from "module_14618" /* 14618 */;
import _modDef14619 from "module_14619" /* 14619 */;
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
let obj2 = { uri: _modDef14617 };
obj[1] = obj2;
let obj3 = { uri: _modDef14618 };
obj[2] = obj3;
obj[3] = { uri: _modDef14619 };
TreasureChestBannerSpotIllustration.asset = { kind: "illustration", width: 173, height: 138 };
({ uri: _modDef14619 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/TreasureChestBannerSpotIllustration.native.tsx");

export { TreasureChestBannerSpotIllustration };
