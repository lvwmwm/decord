// Module ID: 14178
// Function ID: 14179
// Name: BookIllocon
// Dependencies: [19, 21, 14179, 14180, 14181, 7122, 6121, 2]

// Module 14178 (BookIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef14179 from "module_14179" /* 14179 */;
import _modDef14180 from "module_14180" /* 14180 */;
import _modDef14181 from "module_14181" /* 14181 */;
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
    obj2 = num(7122);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14179 };
obj[1] = obj2;
obj[2] = { uri: _modDef14180 };
({ uri: _modDef14180 });
obj[3] = { uri: _modDef14181 };
BookIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef14181 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/BookIllocon.native.tsx");

export { BookIllocon };
