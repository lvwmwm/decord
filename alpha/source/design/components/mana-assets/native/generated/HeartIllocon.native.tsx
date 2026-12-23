// Module ID: 14160
// Function ID: 14161
// Name: HeartIllocon
// Dependencies: [19, 21, 14161, 14162, 14163, 7120, 6119, 2]

// Module 14160 (HeartIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6119 */;
import react_native from "react-native" /* 7120 */;
import _modDef14161 from "module_14161" /* 14161 */;
import _modDef14162 from "module_14162" /* 14162 */;
import _modDef14163 from "module_14163" /* 14163 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class HeartIllocon {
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
let obj2 = { uri: _modDef14161 };
obj[1] = obj2;
obj[2] = { uri: _modDef14162 };
({ uri: _modDef14162 });
obj[3] = { uri: _modDef14163 };
HeartIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef14163 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/HeartIllocon.native.tsx");

export { HeartIllocon };
