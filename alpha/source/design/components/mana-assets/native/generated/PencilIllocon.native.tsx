// Module ID: 13990
// Function ID: 13991
// Name: PencilIllocon
// Dependencies: [19, 21, 13991, 13866, 13992, 7024, 6023, 2]

// Module 13990 (PencilIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef13866 from "module_13866" /* 13866 */;
import _modDef13991 from "module_13991" /* 13991 */;
import _modDef13992 from "module_13992" /* 13992 */;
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
    obj2 = num(7024);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef13991 };
obj[1] = obj2;
obj[2] = { uri: _modDef13866 };
({ uri: _modDef13866 });
obj[3] = { uri: _modDef13992 };
PencilIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef13992 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/PencilIllocon.native.tsx");

export { PencilIllocon };
