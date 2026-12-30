// Module ID: 20370
// Function ID: 20371
// Name: ShopIllocon
// Dependencies: [19, 21, 20371, 20372, 20373, 7123, 6122, 2]

// Module 20370 (ShopIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef20371 from "module_20371" /* 20371 */;
import _modDef20372 from "module_20372" /* 20372 */;
import _modDef20373 from "module_20373" /* 20373 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class ShopIllocon {
  constructor(size) {
    let accessibilityLabel;
    let accessible;
    let obj2;
    let resizeMode;
    let num = size.size;
    ({ accessible, accessibilityLabel, resizeMode } = size);
    if (num === undefined) {
      num = 64;
    }
    const items = [num];
    const memo = react.useMemo(() => {
      size = { width: num, height: num, intrinsicWidth: 64, intrinsicHeight: 64 };
      obj = react_native;
      return obj.getAssetSizeStyle(size);
    }, items);
    obj = { fadeDuration: 0, source: obj2.getAssetSource(obj), style: memo, accessible, accessibilityLabel, resizeMode };
    FastImageDefault;
    obj2 = num(7123);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20371 };
obj[1] = obj2;
obj[2] = { uri: _modDef20372 };
({ uri: _modDef20372 });
obj[3] = { uri: _modDef20373 };
ShopIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef20373 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ShopIllocon.native.tsx");

export { ShopIllocon };
