// Module ID: 19843
// Function ID: 19844
// Name: BotIllocon
// Dependencies: [19, 21, 19844, 19845, 19846, 7123, 6122, 2]

// Module 19843 (BotIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef19844 from "module_19844" /* 19844 */;
import _modDef19845 from "module_19845" /* 19845 */;
import _modDef19846 from "module_19846" /* 19846 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class BotIllocon {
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
let obj2 = { uri: _modDef19844 };
obj[1] = obj2;
obj[2] = { uri: _modDef19845 };
({ uri: _modDef19845 });
obj[3] = { uri: _modDef19846 };
BotIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef19846 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/BotIllocon.native.tsx");

export { BotIllocon };
