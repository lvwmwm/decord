// Module ID: 14442
// Function ID: 14443
// Name: TreasureChestBannerSpotIllustration
// Dependencies: [19, 21, 14443, 14444, 14445, 7024, 6023, 2]

// Module 14442 (TreasureChestBannerSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7024 */;
import _modDef14443 from "module_14443" /* 14443 */;
import _modDef14444 from "module_14444" /* 14444 */;
import _modDef14445 from "module_14445" /* 14445 */;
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
let obj2 = { uri: _modDef14443 };
obj[1] = obj2;
let obj3 = { uri: _modDef14444 };
obj[2] = obj3;
obj[3] = { uri: _modDef14445 };
TreasureChestBannerSpotIllustration.asset = { kind: "illustration", width: 173, height: 138 };
({ uri: _modDef14445 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/TreasureChestBannerSpotIllustration.native.tsx");

export { TreasureChestBannerSpotIllustration };
