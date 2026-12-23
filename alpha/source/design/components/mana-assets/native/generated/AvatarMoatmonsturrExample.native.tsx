// Module ID: 21255
// Function ID: 21256
// Name: AvatarMoatmonsturrExample
// Dependencies: [19, 21, 21256, 21257, 21258, 7122, 6121, 2]

// Module 21255 (AvatarMoatmonsturrExample)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef21256 from "module_21256" /* 21256 */;
import _modDef21257 from "module_21257" /* 21257 */;
import _modDef21258 from "module_21258" /* 21258 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class AvatarMoatmonsturrExample {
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
      size = { width, height, scale: num, intrinsicWidth: 100, intrinsicHeight: 100 };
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
let obj2 = { uri: _modDef21256 };
obj[1] = obj2;
let obj3 = { uri: _modDef21257 };
obj[2] = obj3;
obj[3] = { uri: _modDef21258 };
AvatarMoatmonsturrExample.asset = { kind: "illustration", width: 100, height: 100 };
({ uri: _modDef21258 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/AvatarMoatmonsturrExample.native.tsx");

export { AvatarMoatmonsturrExample };
