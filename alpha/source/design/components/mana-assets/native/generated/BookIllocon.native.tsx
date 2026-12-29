// Module ID: 14248
// Function ID: 14249
// Name: BookIllocon
// Dependencies: [19, 21, 14249, 14250, 14251, 7123, 6122, 2]

// Module 14248 (BookIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef14249 from "module_14249" /* 14249 */;
import _modDef14250 from "module_14250" /* 14250 */;
import _modDef14251 from "module_14251" /* 14251 */;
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
    obj2 = num(7123);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14249 };
obj[1] = obj2;
obj[2] = { uri: _modDef14250 };
({ uri: _modDef14250 });
obj[3] = { uri: _modDef14251 };
BookIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef14251 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/BookIllocon.native.tsx");

export { BookIllocon };
