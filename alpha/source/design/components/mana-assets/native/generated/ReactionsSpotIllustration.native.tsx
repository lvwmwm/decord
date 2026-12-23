// Module ID: 10230
// Function ID: 10231
// Name: ReactionsSpotIllustration
// Dependencies: [19, 21, 10231, 10232, 10233, 7122, 6121, 2]

// Module 10230 (ReactionsSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef10231 from "module_10231" /* 10231 */;
import _modDef10232 from "module_10232" /* 10232 */;
import _modDef10233 from "module_10233" /* 10233 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class ReactionsSpotIllustration {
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
      size = { width, height, scale: num, intrinsicWidth: 288, intrinsicHeight: 192 };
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
let obj2 = { uri: _modDef10231 };
obj[1] = obj2;
let obj3 = { uri: _modDef10232 };
obj[2] = obj3;
obj[3] = { uri: _modDef10233 };
ReactionsSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef10233 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ReactionsSpotIllustration.native.tsx");

export { ReactionsSpotIllustration };
