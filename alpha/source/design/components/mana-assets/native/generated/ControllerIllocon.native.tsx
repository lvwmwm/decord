// Module ID: 13994
// Function ID: 13995
// Name: ControllerIllocon
// Dependencies: [19, 21, 13995, 13996, 13997, 7024, 6023, 2]

// Module 13994 (ControllerIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef13995 from "module_13995" /* 13995 */;
import _modDef13996 from "module_13996" /* 13996 */;
import _modDef13997 from "module_13997" /* 13997 */;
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
let obj2 = { uri: _modDef13995 };
obj[1] = obj2;
obj[2] = { uri: _modDef13996 };
({ uri: _modDef13996 });
obj[3] = { uri: _modDef13997 };
ControllerIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef13997 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ControllerIllocon.native.tsx");

export { ControllerIllocon };
