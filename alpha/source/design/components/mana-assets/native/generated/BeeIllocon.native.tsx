// Module ID: 19611
// Function ID: 19612
// Name: BeeIllocon
// Dependencies: [19, 21, 19612, 19613, 19614, 7024, 6023, 2]

// Module 19611 (BeeIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef19612 from "module_19612" /* 19612 */;
import _modDef19613 from "module_19613" /* 19613 */;
import _modDef19614 from "module_19614" /* 19614 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class BeeIllocon {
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
let obj2 = { uri: _modDef19612 };
obj[1] = obj2;
obj[2] = { uri: _modDef19613 };
({ uri: _modDef19613 });
obj[3] = { uri: _modDef19614 };
BeeIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef19614 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/BeeIllocon.native.tsx");

export { BeeIllocon };
