// Module ID: 14009
// Function ID: 14010
// Name: PaintIllocon
// Dependencies: [19, 21, 14010, 14011, 14012, 7024, 6023, 2]

// Module 14009 (PaintIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef14010 from "module_14010" /* 14010 */;
import _modDef14011 from "module_14011" /* 14011 */;
import _modDef14012 from "module_14012" /* 14012 */;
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
    obj2 = num(7024);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14010 };
obj[1] = obj2;
obj[2] = { uri: _modDef14011 };
({ uri: _modDef14011 });
obj[3] = { uri: _modDef14012 };
PaintIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef14012 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/PaintIllocon.native.tsx");

export { PaintIllocon };
