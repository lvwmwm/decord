// Module ID: 20299
// Function ID: 20300
// Name: ShopIllocon
// Dependencies: [19, 21, 20300, 20301, 20302, 7122, 6121, 2]

// Module 20299 (ShopIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef20300 from "module_20300" /* 20300 */;
import _modDef20301 from "module_20301" /* 20301 */;
import _modDef20302 from "module_20302" /* 20302 */;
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
    obj2 = num(7122);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20300 };
obj[1] = obj2;
obj[2] = { uri: _modDef20301 };
({ uri: _modDef20301 });
obj[3] = { uri: _modDef20302 };
ShopIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef20302 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ShopIllocon.native.tsx");

export { ShopIllocon };
