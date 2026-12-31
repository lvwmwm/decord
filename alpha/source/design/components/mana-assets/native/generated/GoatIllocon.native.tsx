// Module ID: 19807
// Function ID: 19808
// Name: GoatIllocon
// Dependencies: [19, 21, 19808, 19809, 19810, 7123, 6122, 2]

// Module 19807 (GoatIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef19808 from "module_19808" /* 19808 */;
import _modDef19809 from "module_19809" /* 19809 */;
import _modDef19810 from "module_19810" /* 19810 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class GoatIllocon {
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
let obj2 = { uri: _modDef19808 };
obj[1] = obj2;
obj[2] = { uri: _modDef19809 };
({ uri: _modDef19809 });
obj[3] = { uri: _modDef19810 };
GoatIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef19810 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/GoatIllocon.native.tsx");

export { GoatIllocon };
