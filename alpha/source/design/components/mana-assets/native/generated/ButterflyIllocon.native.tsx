// Module ID: 19591
// Function ID: 19592
// Name: ButterflyIllocon
// Dependencies: [19, 21, 19592, 19593, 19594, 7024, 6023, 2]

// Module 19591 (ButterflyIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef19592 from "module_19592" /* 19592 */;
import _modDef19593 from "module_19593" /* 19593 */;
import _modDef19594 from "module_19594" /* 19594 */;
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
let obj2 = { uri: _modDef19592 };
obj[1] = obj2;
obj[2] = { uri: _modDef19593 };
({ uri: _modDef19593 });
obj[3] = { uri: _modDef19594 };
ButterflyIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef19594 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ButterflyIllocon.native.tsx");

export { ButterflyIllocon };
