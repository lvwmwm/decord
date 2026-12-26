// Module ID: 19746
// Function ID: 19747
// Name: BotIllocon
// Dependencies: [19, 21, 19747, 19748, 19749, 7122, 6121, 2]

// Module 19746 (BotIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef19747 from "module_19747" /* 19747 */;
import _modDef19748 from "module_19748" /* 19748 */;
import _modDef19749 from "module_19749" /* 19749 */;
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
    obj2 = num(7122);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19747 };
obj[1] = obj2;
obj[2] = { uri: _modDef19748 };
({ uri: _modDef19748 });
obj[3] = { uri: _modDef19749 };
BotIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef19749 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/BotIllocon.native.tsx");

export { BotIllocon };
