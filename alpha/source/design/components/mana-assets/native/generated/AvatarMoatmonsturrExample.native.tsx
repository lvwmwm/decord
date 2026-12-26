// Module ID: 21271
// Function ID: 21272
// Name: AvatarMoatmonsturrExample
// Dependencies: [19, 21, 21272, 21273, 21274, 7122, 6121, 2]

// Module 21271 (AvatarMoatmonsturrExample)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef21272 from "module_21272" /* 21272 */;
import _modDef21273 from "module_21273" /* 21273 */;
import _modDef21274 from "module_21274" /* 21274 */;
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
let obj2 = { uri: _modDef21272 };
obj[1] = obj2;
let obj3 = { uri: _modDef21273 };
obj[2] = obj3;
obj[3] = { uri: _modDef21274 };
AvatarMoatmonsturrExample.asset = { kind: "illustration", width: 100, height: 100 };
({ uri: _modDef21274 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/AvatarMoatmonsturrExample.native.tsx");

export { AvatarMoatmonsturrExample };
