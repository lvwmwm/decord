// Module ID: 14258
// Function ID: 14259
// Name: HeartIllocon
// Dependencies: [19, 21, 14259, 14260, 14261, 7123, 6122, 2]

// Module 14258 (HeartIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef14259 from "module_14259" /* 14259 */;
import _modDef14260 from "module_14260" /* 14260 */;
import _modDef14261 from "module_14261" /* 14261 */;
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
    obj2 = num(7123);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14259 };
obj[1] = obj2;
obj[2] = { uri: _modDef14260 };
({ uri: _modDef14260 });
obj[3] = { uri: _modDef14261 };
HeartIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef14261 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/HeartIllocon.native.tsx");

export { HeartIllocon };
