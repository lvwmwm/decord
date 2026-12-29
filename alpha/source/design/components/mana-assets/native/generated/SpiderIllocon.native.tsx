// Module ID: 19781
// Function ID: 19782
// Name: SpiderIllocon
// Dependencies: [19, 21, 19782, 19783, 19784, 7123, 6122, 2]

// Module 19781 (SpiderIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef19782 from "module_19782" /* 19782 */;
import _modDef19783 from "module_19783" /* 19783 */;
import _modDef19784 from "module_19784" /* 19784 */;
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
    obj2 = num(7123);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19782 };
obj[1] = obj2;
obj[2] = { uri: _modDef19783 };
({ uri: _modDef19783 });
obj[3] = { uri: _modDef19784 };
SpiderIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef19784 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/SpiderIllocon.native.tsx");

export { SpiderIllocon };
