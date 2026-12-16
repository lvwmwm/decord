// Module ID: 14080
// Function ID: 14081
// Name: GiftBoxSpotIllustration
// Dependencies: [19, 21, 14081, 14082, 14083, 7027, 6027, 2]
// Exports: GiftBoxSpotIllustration

// Module 14080 (GiftBoxSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7027 */;
import _modDef14081 from "module_14081" /* 14081 */;
import _modDef14082 from "module_14082" /* 14082 */;
import _modDef14083 from "module_14083" /* 14083 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14081 };
obj[1] = obj2;
let obj3 = { uri: _modDef14082 };
obj[2] = obj3;
obj[3] = { uri: _modDef14083 };
({ uri: _modDef14083 });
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
