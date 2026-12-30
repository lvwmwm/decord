// Module ID: 19818
// Function ID: 19819
// Name: BeeIllocon
// Dependencies: [19, 21, 19819, 19820, 19821, 7123, 6122, 2]

// Module 19818 (BeeIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef19819 from "module_19819" /* 19819 */;
import _modDef19820 from "module_19820" /* 19820 */;
import _modDef19821 from "module_19821" /* 19821 */;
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
let obj2 = { uri: _modDef19819 };
obj[1] = obj2;
obj[2] = { uri: _modDef19820 };
({ uri: _modDef19820 });
obj[3] = { uri: _modDef19821 };
BeeIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef19821 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/BeeIllocon.native.tsx");

export { BeeIllocon };
