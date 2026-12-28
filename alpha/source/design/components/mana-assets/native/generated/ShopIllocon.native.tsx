// Module ID: 20320
// Function ID: 20321
// Name: ShopIllocon
// Dependencies: [19, 21, 20321, 20322, 20323, 7122, 6121, 2]

// Module 20320 (ShopIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef20321 from "module_20321" /* 20321 */;
import _modDef20322 from "module_20322" /* 20322 */;
import _modDef20323 from "module_20323" /* 20323 */;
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
let obj2 = { uri: _modDef20321 };
obj[1] = obj2;
obj[2] = { uri: _modDef20322 };
({ uri: _modDef20322 });
obj[3] = { uri: _modDef20323 };
ShopIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef20323 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ShopIllocon.native.tsx");

export { ShopIllocon };
