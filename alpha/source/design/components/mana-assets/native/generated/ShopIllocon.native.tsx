// Module ID: 20177
// Function ID: 20178
// Name: ShopIllocon
// Dependencies: [19, 21, 20178, 20179, 20180, 7024, 6023, 2]

// Module 20177 (ShopIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef20178 from "module_20178" /* 20178 */;
import _modDef20179 from "module_20179" /* 20179 */;
import _modDef20180 from "module_20180" /* 20180 */;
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
    obj2 = num(7024);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20178 };
obj[1] = obj2;
obj[2] = { uri: _modDef20179 };
({ uri: _modDef20179 });
obj[3] = { uri: _modDef20180 };
ShopIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef20180 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ShopIllocon.native.tsx");

export { ShopIllocon };
