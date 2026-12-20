// Module ID: 14019
// Function ID: 14020
// Name: ChairIllocon
// Dependencies: [19, 21, 14020, 14021, 14022, 7024, 6023, 2]

// Module 14019 (ChairIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef14020 from "module_14020" /* 14020 */;
import _modDef14021 from "module_14021" /* 14021 */;
import _modDef14022 from "module_14022" /* 14022 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class ChairIllocon {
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
let obj2 = { uri: _modDef14020 };
obj[1] = obj2;
obj[2] = { uri: _modDef14021 };
({ uri: _modDef14021 });
obj[3] = { uri: _modDef14022 };
ChairIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef14022 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ChairIllocon.native.tsx");

export { ChairIllocon };
