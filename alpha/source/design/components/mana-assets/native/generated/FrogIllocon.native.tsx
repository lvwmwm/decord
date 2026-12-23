// Module ID: 19698
// Function ID: 19699
// Name: FrogIllocon
// Dependencies: [19, 21, 19699, 19700, 19701, 7122, 6121, 2]

// Module 19698 (FrogIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef19699 from "module_19699" /* 19699 */;
import _modDef19700 from "module_19700" /* 19700 */;
import _modDef19701 from "module_19701" /* 19701 */;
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
let obj2 = { uri: _modDef19699 };
obj[1] = obj2;
obj[2] = { uri: _modDef19700 };
({ uri: _modDef19700 });
obj[3] = { uri: _modDef19701 };
FrogIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef19701 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/FrogIllocon.native.tsx");

export { FrogIllocon };
