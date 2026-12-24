// Module ID: 19700
// Function ID: 19701
// Name: BunnyIllocon
// Dependencies: [19, 21, 19701, 19702, 19703, 7120, 6119, 2]

// Module 19700 (BunnyIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6119 */;
import react_native from "react-native" /* 7120 */;
import _modDef19701 from "module_19701" /* 19701 */;
import _modDef19702 from "module_19702" /* 19702 */;
import _modDef19703 from "module_19703" /* 19703 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class BunnyIllocon {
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
let obj2 = { uri: _modDef19701 };
obj[1] = obj2;
obj[2] = { uri: _modDef19702 };
({ uri: _modDef19702 });
obj[3] = { uri: _modDef19703 };
BunnyIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef19703 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/BunnyIllocon.native.tsx");

export { BunnyIllocon };
