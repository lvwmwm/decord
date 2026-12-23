// Module ID: 19712
// Function ID: 19713
// Name: ButterflyIllocon
// Dependencies: [19, 21, 19713, 19714, 19715, 7120, 6119, 2]

// Module 19712 (ButterflyIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6119 */;
import react_native from "react-native" /* 7120 */;
import _modDef19713 from "module_19713" /* 19713 */;
import _modDef19714 from "module_19714" /* 19714 */;
import _modDef19715 from "module_19715" /* 19715 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class ButterflyIllocon {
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
    obj2 = num(7120);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19713 };
obj[1] = obj2;
obj[2] = { uri: _modDef19714 };
({ uri: _modDef19714 });
obj[3] = { uri: _modDef19715 };
ButterflyIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef19715 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ButterflyIllocon.native.tsx");

export { ButterflyIllocon };
