// Module ID: 19581
// Function ID: 19582
// Name: BunnyIllocon
// Dependencies: [19, 21, 19582, 19583, 19584, 7024, 6023, 2]

// Module 19581 (BunnyIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef19582 from "module_19582" /* 19582 */;
import _modDef19583 from "module_19583" /* 19583 */;
import _modDef19584 from "module_19584" /* 19584 */;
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
    obj2 = num(7024);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19582 };
obj[1] = obj2;
obj[2] = { uri: _modDef19583 };
({ uri: _modDef19583 });
obj[3] = { uri: _modDef19584 };
BunnyIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef19584 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/BunnyIllocon.native.tsx");

export { BunnyIllocon };
