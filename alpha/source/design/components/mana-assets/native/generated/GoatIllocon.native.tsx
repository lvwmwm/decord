// Module ID: 19694
// Function ID: 19695
// Name: GoatIllocon
// Dependencies: [19, 21, 19695, 19696, 19697, 7122, 6121, 2]

// Module 19694 (GoatIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef19695 from "module_19695" /* 19695 */;
import _modDef19696 from "module_19696" /* 19696 */;
import _modDef19697 from "module_19697" /* 19697 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class GoatIllocon {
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
let obj2 = { uri: _modDef19695 };
obj[1] = obj2;
obj[2] = { uri: _modDef19696 };
({ uri: _modDef19696 });
obj[3] = { uri: _modDef19697 };
GoatIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef19697 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/GoatIllocon.native.tsx");

export { GoatIllocon };
