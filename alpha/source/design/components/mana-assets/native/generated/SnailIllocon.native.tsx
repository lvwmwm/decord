// Module ID: 19690
// Function ID: 19691
// Name: SnailIllocon
// Dependencies: [19, 21, 19691, 19692, 19693, 7122, 6121, 2]

// Module 19690 (SnailIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef19691 from "module_19691" /* 19691 */;
import _modDef19692 from "module_19692" /* 19692 */;
import _modDef19693 from "module_19693" /* 19693 */;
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
    obj2 = num(7122);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19691 };
obj[1] = obj2;
obj[2] = { uri: _modDef19692 };
({ uri: _modDef19692 });
obj[3] = { uri: _modDef19693 };
SnailIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef19693 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/SnailIllocon.native.tsx");

export { SnailIllocon };
