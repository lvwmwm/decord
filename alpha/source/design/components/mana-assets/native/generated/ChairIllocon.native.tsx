// Module ID: 14193
// Function ID: 14194
// Name: ChairIllocon
// Dependencies: [19, 21, 14194, 14195, 14196, 7122, 6121, 2]

// Module 14193 (ChairIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef14194 from "module_14194" /* 14194 */;
import _modDef14195 from "module_14195" /* 14195 */;
import _modDef14196 from "module_14196" /* 14196 */;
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
    obj2 = num(7122);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14194 };
obj[1] = obj2;
obj[2] = { uri: _modDef14195 };
({ uri: _modDef14195 });
obj[3] = { uri: _modDef14196 };
ChairIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef14196 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ChairIllocon.native.tsx");

export { ChairIllocon };
