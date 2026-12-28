// Module ID: 19719
// Function ID: 19720
// Name: FrogIllocon
// Dependencies: [19, 21, 19720, 19721, 19722, 7122, 6121, 2]

// Module 19719 (FrogIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef19720 from "module_19720" /* 19720 */;
import _modDef19721 from "module_19721" /* 19721 */;
import _modDef19722 from "module_19722" /* 19722 */;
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
    obj2 = num(7122);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19720 };
obj[1] = obj2;
obj[2] = { uri: _modDef19721 };
({ uri: _modDef19721 });
obj[3] = { uri: _modDef19722 };
FrogIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef19722 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/FrogIllocon.native.tsx");

export { FrogIllocon };
