// Module ID: 19735
// Function ID: 19736
// Name: ButterflyIllocon
// Dependencies: [19, 21, 19736, 19737, 19738, 7122, 6121, 2]

// Module 19735 (ButterflyIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef19736 from "module_19736" /* 19736 */;
import _modDef19737 from "module_19737" /* 19737 */;
import _modDef19738 from "module_19738" /* 19738 */;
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
let obj2 = { uri: _modDef19736 };
obj[1] = obj2;
obj[2] = { uri: _modDef19737 };
({ uri: _modDef19737 });
obj[3] = { uri: _modDef19738 };
ButterflyIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef19738 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ButterflyIllocon.native.tsx");

export { ButterflyIllocon };
