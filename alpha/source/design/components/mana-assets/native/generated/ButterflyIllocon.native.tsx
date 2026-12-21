// Module ID: 19599
// Function ID: 19600
// Name: ButterflyIllocon
// Dependencies: [19, 21, 19600, 19601, 19602, 7024, 6023, 2]

// Module 19599 (ButterflyIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef19600 from "module_19600" /* 19600 */;
import _modDef19601 from "module_19601" /* 19601 */;
import _modDef19602 from "module_19602" /* 19602 */;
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
    obj2 = num(7024);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19600 };
obj[1] = obj2;
obj[2] = { uri: _modDef19601 };
({ uri: _modDef19601 });
obj[3] = { uri: _modDef19602 };
ButterflyIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef19602 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ButterflyIllocon.native.tsx");

export { ButterflyIllocon };
