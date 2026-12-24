// Module ID: 19716
// Function ID: 19717
// Name: BunnyIllocon
// Dependencies: [19, 21, 19717, 19718, 19719, 7122, 6121, 2]

// Module 19716 (BunnyIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef19717 from "module_19717" /* 19717 */;
import _modDef19718 from "module_19718" /* 19718 */;
import _modDef19719 from "module_19719" /* 19719 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class BunnyIllocon {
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
let obj2 = { uri: _modDef19717 };
obj[1] = obj2;
obj[2] = { uri: _modDef19718 };
({ uri: _modDef19718 });
obj[3] = { uri: _modDef19719 };
BunnyIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef19719 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/BunnyIllocon.native.tsx");

export { BunnyIllocon };
