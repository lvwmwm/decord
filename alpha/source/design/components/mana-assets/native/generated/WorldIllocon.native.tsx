// Module ID: 14023
// Function ID: 14024
// Name: WorldIllocon
// Dependencies: [19, 21, 14024, 14025, 14026, 7024, 6023, 2]

// Module 14023 (WorldIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef14024 from "module_14024" /* 14024 */;
import _modDef14025 from "module_14025" /* 14025 */;
import _modDef14026 from "module_14026" /* 14026 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class WorldIllocon {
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
let obj2 = { uri: _modDef14024 };
obj[1] = obj2;
obj[2] = { uri: _modDef14025 };
({ uri: _modDef14025 });
obj[3] = { uri: _modDef14026 };
WorldIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef14026 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/WorldIllocon.native.tsx");

export { WorldIllocon };
