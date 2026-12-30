// Module ID: 21325
// Function ID: 21326
// Name: AvatarMoatmonsturrExample
// Dependencies: [19, 21, 21326, 21327, 21328, 7123, 6122, 2]

// Module 21325 (AvatarMoatmonsturrExample)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7123 */;
import _modDef21326 from "module_21326" /* 21326 */;
import _modDef21327 from "module_21327" /* 21327 */;
import _modDef21328 from "module_21328" /* 21328 */;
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
let obj2 = { uri: _modDef21326 };
obj[1] = obj2;
let obj3 = { uri: _modDef21327 };
obj[2] = obj3;
obj[3] = { uri: _modDef21328 };
AvatarMoatmonsturrExample.asset = { kind: "illustration", width: 100, height: 100 };
({ uri: _modDef21328 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/AvatarMoatmonsturrExample.native.tsx");

export { AvatarMoatmonsturrExample };
