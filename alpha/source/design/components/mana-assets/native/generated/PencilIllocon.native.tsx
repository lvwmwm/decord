// Module ID: 14155
// Function ID: 14156
// Name: PencilIllocon
// Dependencies: [19, 21, 14156, 14031, 14157, 7122, 6121, 2]

// Module 14155 (PencilIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef14031 from "module_14031" /* 14031 */;
import _modDef14156 from "module_14156" /* 14156 */;
import _modDef14157 from "module_14157" /* 14157 */;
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
    obj2 = num(7122);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14156 };
obj[1] = obj2;
obj[2] = { uri: _modDef14031 };
({ uri: _modDef14031 });
obj[3] = { uri: _modDef14157 };
PencilIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef14157 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/PencilIllocon.native.tsx");

export { PencilIllocon };
