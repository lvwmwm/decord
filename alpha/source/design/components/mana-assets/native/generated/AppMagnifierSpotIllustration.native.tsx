// Module ID: 20980
// Function ID: 20981
// Name: AppMagnifierSpotIllustration
// Dependencies: [19, 21, 20981, 20982, 20983, 7122, 6121, 2]

// Module 20980 (AppMagnifierSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef20981 from "module_20981" /* 20981 */;
import _modDef20982 from "module_20982" /* 20982 */;
import _modDef20983 from "module_20983" /* 20983 */;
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
let obj2 = { uri: _modDef20981 };
obj[1] = obj2;
let obj3 = { uri: _modDef20982 };
obj[2] = obj3;
obj[3] = { uri: _modDef20983 };
AppMagnifierSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef20983 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/AppMagnifierSpotIllustration.native.tsx");

export { AppMagnifierSpotIllustration };
