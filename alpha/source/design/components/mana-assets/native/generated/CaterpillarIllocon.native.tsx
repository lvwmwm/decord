// Module ID: 19589
// Function ID: 19590
// Name: CaterpillarIllocon
// Dependencies: [19, 21, 19590, 19591, 19592, 7024, 6023, 2]

// Module 19589 (CaterpillarIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef19590 from "module_19590" /* 19590 */;
import _modDef19591 from "module_19591" /* 19591 */;
import _modDef19592 from "module_19592" /* 19592 */;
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
    obj2 = num(7024);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19590 };
obj[1] = obj2;
obj[2] = { uri: _modDef19591 };
({ uri: _modDef19591 });
obj[3] = { uri: _modDef19592 };
CaterpillarIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef19592 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/CaterpillarIllocon.native.tsx");

export { CaterpillarIllocon };
