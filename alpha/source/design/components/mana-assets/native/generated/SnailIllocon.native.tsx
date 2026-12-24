// Module ID: 19704
// Function ID: 19705
// Name: SnailIllocon
// Dependencies: [19, 21, 19705, 19706, 19707, 7122, 6121, 2]

// Module 19704 (SnailIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef19705 from "module_19705" /* 19705 */;
import _modDef19706 from "module_19706" /* 19706 */;
import _modDef19707 from "module_19707" /* 19707 */;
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
let obj2 = { uri: _modDef19705 };
obj[1] = obj2;
obj[2] = { uri: _modDef19706 };
({ uri: _modDef19706 });
obj[3] = { uri: _modDef19707 };
SnailIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef19707 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/SnailIllocon.native.tsx");

export { SnailIllocon };
