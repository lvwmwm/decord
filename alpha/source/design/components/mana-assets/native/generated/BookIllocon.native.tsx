// Module ID: 14051
// Function ID: 14052
// Name: BookIllocon
// Dependencies: [19, 21, 14052, 14053, 14054, 7024, 6023, 2]

// Module 14051 (BookIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef14052 from "module_14052" /* 14052 */;
import _modDef14053 from "module_14053" /* 14053 */;
import _modDef14054 from "module_14054" /* 14054 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class BookIllocon {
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
let obj2 = { uri: _modDef14052 };
obj[1] = obj2;
obj[2] = { uri: _modDef14053 };
({ uri: _modDef14053 });
obj[3] = { uri: _modDef14054 };
BookIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef14054 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/BookIllocon.native.tsx");

export { BookIllocon };
