// Module ID: 19785
// Function ID: 19786
// Name: BeeIllocon
// Dependencies: [19, 21, 19786, 19787, 19788, 7123, 6122, 2]

// Module 19785 (BeeIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef19786 from "module_19786" /* 19786 */;
import _modDef19787 from "module_19787" /* 19787 */;
import _modDef19788 from "module_19788" /* 19788 */;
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
    obj2 = num(7123);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19786 };
obj[1] = obj2;
obj[2] = { uri: _modDef19787 };
({ uri: _modDef19787 });
obj[3] = { uri: _modDef19788 };
BeeIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef19788 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/BeeIllocon.native.tsx");

export { BeeIllocon };
