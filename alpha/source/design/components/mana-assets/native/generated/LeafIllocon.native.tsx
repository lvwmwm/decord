// Module ID: 14256
// Function ID: 14257
// Name: LeafIllocon
// Dependencies: [19, 21, 14257, 14258, 14259, 7123, 6122, 2]

// Module 14256 (LeafIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef14257 from "module_14257" /* 14257 */;
import _modDef14258 from "module_14258" /* 14258 */;
import _modDef14259 from "module_14259" /* 14259 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class LeafIllocon {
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
let obj2 = { uri: _modDef14257 };
obj[1] = obj2;
obj[2] = { uri: _modDef14258 };
({ uri: _modDef14258 });
obj[3] = { uri: _modDef14259 };
LeafIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef14259 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/LeafIllocon.native.tsx");

export { LeafIllocon };
