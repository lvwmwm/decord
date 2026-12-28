// Module ID: 14197
// Function ID: 14198
// Name: WorldIllocon
// Dependencies: [19, 21, 14198, 14199, 14200, 7122, 6121, 2]

// Module 14197 (WorldIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef14198 from "module_14198" /* 14198 */;
import _modDef14199 from "module_14199" /* 14199 */;
import _modDef14200 from "module_14200" /* 14200 */;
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
    obj2 = num(7122);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14198 };
obj[1] = obj2;
obj[2] = { uri: _modDef14199 };
({ uri: _modDef14199 });
obj[3] = { uri: _modDef14200 };
WorldIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef14200 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/WorldIllocon.native.tsx");

export { WorldIllocon };
