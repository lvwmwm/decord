// Module ID: 19728
// Function ID: 19729
// Name: ButterflyIllocon
// Dependencies: [19, 21, 19729, 19730, 19731, 7122, 6121, 2]

// Module 19728 (ButterflyIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef19729 from "module_19729" /* 19729 */;
import _modDef19730 from "module_19730" /* 19730 */;
import _modDef19731 from "module_19731" /* 19731 */;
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
    obj2 = num(7122);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19729 };
obj[1] = obj2;
obj[2] = { uri: _modDef19730 };
({ uri: _modDef19730 });
obj[3] = { uri: _modDef19731 };
ButterflyIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef19731 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ButterflyIllocon.native.tsx");

export { ButterflyIllocon };
