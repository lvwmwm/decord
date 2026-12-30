// Module ID: 19802
// Function ID: 19803
// Name: CaterpillarIllocon
// Dependencies: [19, 21, 19803, 19804, 19805, 7123, 6122, 2]

// Module 19802 (CaterpillarIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef19803 from "module_19803" /* 19803 */;
import _modDef19804 from "module_19804" /* 19804 */;
import _modDef19805 from "module_19805" /* 19805 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class CaterpillarIllocon {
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
let obj2 = { uri: _modDef19803 };
obj[1] = obj2;
obj[2] = { uri: _modDef19804 };
({ uri: _modDef19804 });
obj[3] = { uri: _modDef19805 };
CaterpillarIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef19805 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/CaterpillarIllocon.native.tsx");

export { CaterpillarIllocon };
