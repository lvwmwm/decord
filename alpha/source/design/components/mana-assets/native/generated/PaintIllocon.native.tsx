// Module ID: 14182
// Function ID: 14183
// Name: PaintIllocon
// Dependencies: [19, 21, 14183, 14184, 14185, 7122, 6121, 2]

// Module 14182 (PaintIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef14183 from "module_14183" /* 14183 */;
import _modDef14184 from "module_14184" /* 14184 */;
import _modDef14185 from "module_14185" /* 14185 */;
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
    obj2 = num(7122);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14183 };
obj[1] = obj2;
obj[2] = { uri: _modDef14184 };
({ uri: _modDef14184 });
obj[3] = { uri: _modDef14185 };
PaintIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef14185 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/PaintIllocon.native.tsx");

export { PaintIllocon };
