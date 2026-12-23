// Module ID: 14164
// Function ID: 14165
// Name: AppleIllocon
// Dependencies: [19, 21, 14165, 14166, 14167, 7120, 6119, 2]

// Module 14164 (AppleIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6119 */;
import react_native from "react-native" /* 7120 */;
import _modDef14165 from "module_14165" /* 14165 */;
import _modDef14166 from "module_14166" /* 14166 */;
import _modDef14167 from "module_14167" /* 14167 */;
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
    obj2 = num(7120);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14165 };
obj[1] = obj2;
obj[2] = { uri: _modDef14166 };
({ uri: _modDef14166 });
obj[3] = { uri: _modDef14167 };
AppleIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef14167 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/AppleIllocon.native.tsx");

export { AppleIllocon };
