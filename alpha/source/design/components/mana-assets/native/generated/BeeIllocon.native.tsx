// Module ID: 19603
// Function ID: 19604
// Name: BeeIllocon
// Dependencies: [19, 21, 19604, 19605, 19606, 7024, 6023, 2]

// Module 19603 (BeeIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef19604 from "module_19604" /* 19604 */;
import _modDef19605 from "module_19605" /* 19605 */;
import _modDef19606 from "module_19606" /* 19606 */;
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
let obj2 = { uri: _modDef19604 };
obj[1] = obj2;
obj[2] = { uri: _modDef19605 };
({ uri: _modDef19605 });
obj[3] = { uri: _modDef19606 };
BeeIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef19606 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/BeeIllocon.native.tsx");

export { BeeIllocon };
