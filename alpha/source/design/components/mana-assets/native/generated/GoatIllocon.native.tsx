// Module ID: 19715
// Function ID: 19716
// Name: GoatIllocon
// Dependencies: [19, 21, 19716, 19717, 19718, 7122, 6121, 2]

// Module 19715 (GoatIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef19716 from "module_19716" /* 19716 */;
import _modDef19717 from "module_19717" /* 19717 */;
import _modDef19718 from "module_19718" /* 19718 */;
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
    obj2 = num(7122);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19716 };
obj[1] = obj2;
obj[2] = { uri: _modDef19717 };
({ uri: _modDef19717 });
obj[3] = { uri: _modDef19718 };
GoatIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef19718 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/GoatIllocon.native.tsx");

export { GoatIllocon };
