// Module ID: 19708
// Function ID: 19709
// Name: CaterpillarIllocon
// Dependencies: [19, 21, 19709, 19710, 19711, 7120, 6119, 2]

// Module 19708 (CaterpillarIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6119 */;
import react_native from "react-native" /* 7120 */;
import _modDef19709 from "module_19709" /* 19709 */;
import _modDef19710 from "module_19710" /* 19710 */;
import _modDef19711 from "module_19711" /* 19711 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class CaterpillarIllocon {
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
    obj2 = num(7120);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19709 };
obj[1] = obj2;
obj[2] = { uri: _modDef19710 };
({ uri: _modDef19710 });
obj[3] = { uri: _modDef19711 };
CaterpillarIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef19711 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/CaterpillarIllocon.native.tsx");

export { CaterpillarIllocon };
