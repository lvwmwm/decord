// Module ID: 20835
// Function ID: 20836
// Name: AppMagnifierSpotIllustration
// Dependencies: [19, 21, 20836, 20837, 20838, 7024, 6023, 2]

// Module 20835 (AppMagnifierSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7024 */;
import _modDef20836 from "module_20836" /* 20836 */;
import _modDef20837 from "module_20837" /* 20837 */;
import _modDef20838 from "module_20838" /* 20838 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class AppMagnifierSpotIllustration {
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
let obj2 = { uri: _modDef20836 };
obj[1] = obj2;
let obj3 = { uri: _modDef20837 };
obj[2] = obj3;
obj[3] = { uri: _modDef20838 };
AppMagnifierSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef20838 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/AppMagnifierSpotIllustration.native.tsx");

export { AppMagnifierSpotIllustration };
