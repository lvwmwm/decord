// Module ID: 19743
// Function ID: 19744
// Name: SpiderIllocon
// Dependencies: [19, 21, 19744, 19745, 19746, 7122, 6121, 2]

// Module 19743 (SpiderIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef19744 from "module_19744" /* 19744 */;
import _modDef19745 from "module_19745" /* 19745 */;
import _modDef19746 from "module_19746" /* 19746 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class SpiderIllocon {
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
    obj2 = num(7122);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19744 };
obj[1] = obj2;
obj[2] = { uri: _modDef19745 };
({ uri: _modDef19745 });
obj[3] = { uri: _modDef19746 };
SpiderIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef19746 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/SpiderIllocon.native.tsx");

export { SpiderIllocon };
