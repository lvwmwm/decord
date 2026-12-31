// Module ID: 19839
// Function ID: 19840
// Name: BeeIllocon
// Dependencies: [19, 21, 19840, 19841, 19842, 7123, 6122, 2]

// Module 19839 (BeeIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef19840 from "module_19840" /* 19840 */;
import _modDef19841 from "module_19841" /* 19841 */;
import _modDef19842 from "module_19842" /* 19842 */;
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
let obj2 = { uri: _modDef19840 };
obj[1] = obj2;
obj[2] = { uri: _modDef19841 };
({ uri: _modDef19841 });
obj[3] = { uri: _modDef19842 };
BeeIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef19842 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/BeeIllocon.native.tsx");

export { BeeIllocon };
