// Module ID: 21309
// Function ID: 21310
// Name: PlaneIllocon
// Dependencies: [19, 21, 21310, 13753, 21311, 7024, 6023, 2]

// Module 21309 (PlaneIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef13753 from "module_13753" /* 13753 */;
import _modDef21310 from "module_21310" /* 21310 */;
import _modDef21311 from "module_21311" /* 21311 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class PlaneIllocon {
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
let obj2 = { uri: _modDef21310 };
obj[1] = obj2;
obj[2] = { uri: _modDef13753 };
({ uri: _modDef13753 });
obj[3] = { uri: _modDef21311 };
PlaneIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef21311 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/PlaneIllocon.native.tsx");

export { PlaneIllocon };
