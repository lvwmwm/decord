// Module ID: 19583
// Function ID: 19584
// Name: FrogIllocon
// Dependencies: [19, 21, 19584, 19585, 19586, 7024, 6023, 2]

// Module 19583 (FrogIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef19584 from "module_19584" /* 19584 */;
import _modDef19585 from "module_19585" /* 19585 */;
import _modDef19586 from "module_19586" /* 19586 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class FrogIllocon {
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
let obj2 = { uri: _modDef19584 };
obj[1] = obj2;
obj[2] = { uri: _modDef19585 };
({ uri: _modDef19585 });
obj[3] = { uri: _modDef19586 };
FrogIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef19586 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/FrogIllocon.native.tsx");

export { FrogIllocon };
