// Module ID: 14172
// Function ID: 14173
// Name: PaintIllocon
// Dependencies: [19, 21, 14173, 14174, 14175, 7120, 6119, 2]

// Module 14172 (PaintIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6119 */;
import react_native from "react-native" /* 7120 */;
import _modDef14173 from "module_14173" /* 14173 */;
import _modDef14174 from "module_14174" /* 14174 */;
import _modDef14175 from "module_14175" /* 14175 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class PaintIllocon {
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
let obj2 = { uri: _modDef14173 };
obj[1] = obj2;
obj[2] = { uri: _modDef14174 };
({ uri: _modDef14174 });
obj[3] = { uri: _modDef14175 };
PaintIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef14175 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/PaintIllocon.native.tsx");

export { PaintIllocon };
