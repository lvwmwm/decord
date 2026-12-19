// Module ID: 10114
// Function ID: 10115
// Name: ReactionsSpotIllustration
// Dependencies: [19, 21, 10115, 10116, 10117, 7024, 6023, 2]

// Module 10114 (ReactionsSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7024 */;
import _modDef10115 from "module_10115" /* 10115 */;
import _modDef10116 from "module_10116" /* 10116 */;
import _modDef10117 from "module_10117" /* 10117 */;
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
let obj2 = { uri: _modDef10115 };
obj[1] = obj2;
let obj3 = { uri: _modDef10116 };
obj[2] = obj3;
obj[3] = { uri: _modDef10117 };
ReactionsSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef10117 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ReactionsSpotIllustration.native.tsx");

export { ReactionsSpotIllustration };
