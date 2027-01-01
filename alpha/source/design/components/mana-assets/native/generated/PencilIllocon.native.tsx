// Module ID: 14347
// Function ID: 14348
// Name: PencilIllocon
// Dependencies: [19, 21, 14348, 14227, 14349, 7123, 6122, 2]

// Module 14347 (PencilIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef14227 from "module_14227" /* 14227 */;
import _modDef14348 from "module_14348" /* 14348 */;
import _modDef14349 from "module_14349" /* 14349 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class PencilIllocon {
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
let obj2 = { uri: _modDef14348 };
obj[1] = obj2;
obj[2] = { uri: _modDef14227 };
({ uri: _modDef14227 });
obj[3] = { uri: _modDef14349 };
PencilIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef14349 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/PencilIllocon.native.tsx");

export { PencilIllocon };
