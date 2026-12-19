// Module ID: 19567
// Function ID: 19568
// Name: SnailIllocon
// Dependencies: [19, 21, 19568, 19569, 19570, 7024, 6023, 2]

// Module 19567 (SnailIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef19568 from "module_19568" /* 19568 */;
import _modDef19569 from "module_19569" /* 19569 */;
import _modDef19570 from "module_19570" /* 19570 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class SnailIllocon {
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
let obj2 = { uri: _modDef19568 };
obj[1] = obj2;
obj[2] = { uri: _modDef19569 };
({ uri: _modDef19569 });
obj[3] = { uri: _modDef19570 };
SnailIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef19570 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/SnailIllocon.native.tsx");

export { SnailIllocon };
