// Module ID: 21455
// Function ID: 21456
// Name: PlaneIllocon
// Dependencies: [19, 21, 21456, 13926, 21457, 7122, 6121, 2]

// Module 21455 (PlaneIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef13926 from "module_13926" /* 13926 */;
import _modDef21456 from "module_21456" /* 21456 */;
import _modDef21457 from "module_21457" /* 21457 */;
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
let obj2 = { uri: _modDef21456 };
obj[1] = obj2;
obj[2] = { uri: _modDef13926 };
({ uri: _modDef13926 });
obj[3] = { uri: _modDef21457 };
PlaneIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef21457 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/PlaneIllocon.native.tsx");

export { PlaneIllocon };
