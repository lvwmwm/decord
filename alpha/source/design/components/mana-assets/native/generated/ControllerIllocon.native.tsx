// Module ID: 14039
// Function ID: 14040
// Name: ControllerIllocon
// Dependencies: [19, 21, 14040, 14041, 14042, 7024, 6023, 2]

// Module 14039 (ControllerIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef14040 from "module_14040" /* 14040 */;
import _modDef14041 from "module_14041" /* 14041 */;
import _modDef14042 from "module_14042" /* 14042 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class ControllerIllocon {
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
let obj2 = { uri: _modDef14040 };
obj[1] = obj2;
obj[2] = { uri: _modDef14041 };
({ uri: _modDef14041 });
obj[3] = { uri: _modDef14042 };
ControllerIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef14042 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ControllerIllocon.native.tsx");

export { ControllerIllocon };
