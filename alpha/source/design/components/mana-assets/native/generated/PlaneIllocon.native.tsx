// Module ID: 21511
// Function ID: 21512
// Name: PlaneIllocon
// Dependencies: [19, 21, 21512, 14014, 21513, 7123, 6122, 2]

// Module 21511 (PlaneIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef14014 from "module_14014" /* 14014 */;
import _modDef21512 from "module_21512" /* 21512 */;
import _modDef21513 from "module_21513" /* 21513 */;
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
    obj2 = num(7123);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef21512 };
obj[1] = obj2;
obj[2] = { uri: _modDef14014 };
({ uri: _modDef14014 });
obj[3] = { uri: _modDef21513 };
PlaneIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef21513 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/PlaneIllocon.native.tsx");

export { PlaneIllocon };
