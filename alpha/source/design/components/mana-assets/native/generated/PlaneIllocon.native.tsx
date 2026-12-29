// Module ID: 21485
// Function ID: 21486
// Name: PlaneIllocon
// Dependencies: [19, 21, 21486, 13996, 21487, 7123, 6122, 2]

// Module 21485 (PlaneIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef13996 from "module_13996" /* 13996 */;
import _modDef21486 from "module_21486" /* 21486 */;
import _modDef21487 from "module_21487" /* 21487 */;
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
let obj2 = { uri: _modDef21486 };
obj[1] = obj2;
obj[2] = { uri: _modDef13996 };
({ uri: _modDef13996 });
obj[3] = { uri: _modDef21487 };
PlaneIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef21487 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/PlaneIllocon.native.tsx");

export { PlaneIllocon };
