// Module ID: 14158
// Function ID: 14159
// Name: ControllerIllocon
// Dependencies: [19, 21, 14159, 14160, 14161, 7122, 6121, 2]

// Module 14158 (ControllerIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef14159 from "module_14159" /* 14159 */;
import _modDef14160 from "module_14160" /* 14160 */;
import _modDef14161 from "module_14161" /* 14161 */;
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
    obj2 = num(7122);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14159 };
obj[1] = obj2;
obj[2] = { uri: _modDef14160 };
({ uri: _modDef14160 });
obj[3] = { uri: _modDef14161 };
ControllerIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef14161 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ControllerIllocon.native.tsx");

export { ControllerIllocon };
