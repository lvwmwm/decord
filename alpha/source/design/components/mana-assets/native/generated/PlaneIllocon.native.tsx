// Module ID: 21463
// Function ID: 21464
// Name: PlaneIllocon
// Dependencies: [19, 21, 21464, 13928, 21465, 7122, 6121, 2]

// Module 21463 (PlaneIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef13928 from "module_13928" /* 13928 */;
import _modDef21464 from "module_21464" /* 21464 */;
import _modDef21465 from "module_21465" /* 21465 */;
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
    obj2 = num(7122);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef21464 };
obj[1] = obj2;
obj[2] = { uri: _modDef13928 };
({ uri: _modDef13928 });
obj[3] = { uri: _modDef21465 };
PlaneIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef21465 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/PlaneIllocon.native.tsx");

export { PlaneIllocon };
