// Module ID: 17356
// Function ID: 17357
// Name: SecurityKeySpotIllustration
// Dependencies: [19, 21, 17357, 17358, 17359, 7123, 6122, 2]

// Module 17356 (SecurityKeySpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7123 */;
import _modDef17357 from "module_17357" /* 17357 */;
import _modDef17358 from "module_17358" /* 17358 */;
import _modDef17359 from "module_17359" /* 17359 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class SecurityKeySpotIllustration {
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
let obj2 = { uri: _modDef17357 };
obj[1] = obj2;
let obj3 = { uri: _modDef17358 };
obj[2] = obj3;
obj[3] = { uri: _modDef17359 };
SecurityKeySpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef17359 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/SecurityKeySpotIllustration.native.tsx");

export { SecurityKeySpotIllustration };
