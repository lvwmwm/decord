// Module ID: 10238
// Function ID: 10239
// Name: StickersSpotIllustration
// Dependencies: [19, 21, 10239, 10240, 10241, 7122, 6121, 2]

// Module 10238 (StickersSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef10239 from "module_10239" /* 10239 */;
import _modDef10240 from "module_10240" /* 10240 */;
import _modDef10241 from "module_10241" /* 10241 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class StickersSpotIllustration {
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
let obj2 = { uri: _modDef10239 };
obj[1] = obj2;
let obj3 = { uri: _modDef10240 };
obj[2] = obj3;
obj[3] = { uri: _modDef10241 };
StickersSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef10241 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/StickersSpotIllustration.native.tsx");

export { StickersSpotIllustration };
