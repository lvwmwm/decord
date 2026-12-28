// Module ID: 14176
// Function ID: 14177
// Name: AppleIllocon
// Dependencies: [19, 21, 14177, 14178, 14179, 7122, 6121, 2]

// Module 14176 (AppleIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef14177 from "module_14177" /* 14177 */;
import _modDef14178 from "module_14178" /* 14178 */;
import _modDef14179 from "module_14179" /* 14179 */;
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
    obj2 = num(7122);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14177 };
obj[1] = obj2;
obj[2] = { uri: _modDef14178 };
({ uri: _modDef14178 });
obj[3] = { uri: _modDef14179 };
AppleIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef14179 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/AppleIllocon.native.tsx");

export { AppleIllocon };
