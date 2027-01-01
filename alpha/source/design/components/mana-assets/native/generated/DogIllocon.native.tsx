// Module ID: 19840
// Function ID: 19841
// Name: DogIllocon
// Dependencies: [19, 21, 19841, 19842, 19843, 7123, 6122, 2]

// Module 19840 (DogIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef19841 from "module_19841" /* 19841 */;
import _modDef19842 from "module_19842" /* 19842 */;
import _modDef19843 from "module_19843" /* 19843 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class DogIllocon {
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
let obj2 = { uri: _modDef19841 };
obj[1] = obj2;
obj[2] = { uri: _modDef19842 };
({ uri: _modDef19842 });
obj[3] = { uri: _modDef19843 };
DogIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef19843 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/DogIllocon.native.tsx");

export { DogIllocon };
