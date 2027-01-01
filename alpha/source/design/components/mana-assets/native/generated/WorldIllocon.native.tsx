// Module ID: 14379
// Function ID: 14380
// Name: WorldIllocon
// Dependencies: [19, 21, 14380, 14381, 14382, 7123, 6122, 2]

// Module 14379 (WorldIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef14380 from "module_14380" /* 14380 */;
import _modDef14381 from "module_14381" /* 14381 */;
import _modDef14382 from "module_14382" /* 14382 */;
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
    obj2 = num(7123);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14380 };
obj[1] = obj2;
obj[2] = { uri: _modDef14381 };
({ uri: _modDef14381 });
obj[3] = { uri: _modDef14382 };
WorldIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef14382 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/WorldIllocon.native.tsx");

export { WorldIllocon };
