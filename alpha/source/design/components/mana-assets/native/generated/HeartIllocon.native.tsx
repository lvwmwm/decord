// Module ID: 13997
// Function ID: 13998
// Name: HeartIllocon
// Dependencies: [19, 21, 13998, 13999, 14000, 7024, 6023, 2]

// Module 13997 (HeartIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef13998 from "module_13998" /* 13998 */;
import _modDef13999 from "module_13999" /* 13999 */;
import _modDef14000 from "module_14000" /* 14000 */;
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
    obj2 = num(7024);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef13998 };
obj[1] = obj2;
obj[2] = { uri: _modDef13999 };
({ uri: _modDef13999 });
obj[3] = { uri: _modDef14000 };
HeartIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef14000 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/HeartIllocon.native.tsx");

export { HeartIllocon };
