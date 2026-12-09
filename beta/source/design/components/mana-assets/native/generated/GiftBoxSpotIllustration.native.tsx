// Module ID: 13886
// Function ID: 13887
// Name: GiftBoxSpotIllustration
// Dependencies: [19, 21, 13887, 13888, 13889, 6902, 5906, 2]
// Exports: GiftBoxSpotIllustration

// Module 13886 (GiftBoxSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 6902 */;
import _modDef13887 from "module_13887" /* 13887 */;
import _modDef13888 from "module_13888" /* 13888 */;
import _modDef13889 from "module_13889" /* 13889 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef13887 };
obj[1] = obj2;
let obj3 = { uri: _modDef13888 };
obj[2] = obj3;
obj[3] = { uri: _modDef13889 };
({ uri: _modDef13889 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/GiftBoxSpotIllustration.native.tsx");

export function GiftBoxSpotIllustration(width) {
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
