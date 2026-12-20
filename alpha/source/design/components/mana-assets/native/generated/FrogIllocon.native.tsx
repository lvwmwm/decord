// Module ID: 19577
// Function ID: 19578
// Name: FrogIllocon
// Dependencies: [19, 21, 19578, 19579, 19580, 7024, 6023, 2]

// Module 19577 (FrogIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef19578 from "module_19578" /* 19578 */;
import _modDef19579 from "module_19579" /* 19579 */;
import _modDef19580 from "module_19580" /* 19580 */;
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
let obj2 = { uri: _modDef19578 };
obj[1] = obj2;
obj[2] = { uri: _modDef19579 };
({ uri: _modDef19579 });
obj[3] = { uri: _modDef19580 };
FrogIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef19580 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/FrogIllocon.native.tsx");

export { FrogIllocon };
