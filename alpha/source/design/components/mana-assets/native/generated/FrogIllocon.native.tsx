// Module ID: 19820
// Function ID: 19821
// Name: FrogIllocon
// Dependencies: [19, 21, 19821, 19822, 19823, 7123, 6122, 2]

// Module 19820 (FrogIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef19821 from "module_19821" /* 19821 */;
import _modDef19822 from "module_19822" /* 19822 */;
import _modDef19823 from "module_19823" /* 19823 */;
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
    obj2 = num(7123);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19821 };
obj[1] = obj2;
obj[2] = { uri: _modDef19822 };
({ uri: _modDef19822 });
obj[3] = { uri: _modDef19823 };
FrogIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef19823 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/FrogIllocon.native.tsx");

export { FrogIllocon };
