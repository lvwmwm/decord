// Module ID: 20381
// Function ID: 20382
// Name: ShopIllocon
// Dependencies: [19, 21, 20382, 20383, 20384, 7123, 6122, 2]

// Module 20381 (ShopIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef20382 from "module_20382" /* 20382 */;
import _modDef20383 from "module_20383" /* 20383 */;
import _modDef20384 from "module_20384" /* 20384 */;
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
let obj2 = { uri: _modDef20382 };
obj[1] = obj2;
obj[2] = { uri: _modDef20383 };
({ uri: _modDef20383 });
obj[3] = { uri: _modDef20384 };
ShopIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef20384 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ShopIllocon.native.tsx");

export { ShopIllocon };
