// Module ID: 14262
// Function ID: 14263
// Name: AppleIllocon
// Dependencies: [19, 21, 14263, 14264, 14265, 7123, 6122, 2]

// Module 14262 (AppleIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef14263 from "module_14263" /* 14263 */;
import _modDef14264 from "module_14264" /* 14264 */;
import _modDef14265 from "module_14265" /* 14265 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class AppleIllocon {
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
let obj2 = { uri: _modDef14263 };
obj[1] = obj2;
obj[2] = { uri: _modDef14264 };
({ uri: _modDef14264 });
obj[3] = { uri: _modDef14265 };
AppleIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef14265 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/AppleIllocon.native.tsx");

export { AppleIllocon };
