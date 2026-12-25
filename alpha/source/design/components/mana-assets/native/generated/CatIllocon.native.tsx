// Module ID: 19721
// Function ID: 19722
// Name: CatIllocon
// Dependencies: [19, 21, 19722, 19723, 19724, 7122, 6121, 2]

// Module 19721 (CatIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef19722 from "module_19722" /* 19722 */;
import _modDef19723 from "module_19723" /* 19723 */;
import _modDef19724 from "module_19724" /* 19724 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class CatIllocon {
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
let obj2 = { uri: _modDef19722 };
obj[1] = obj2;
obj[2] = { uri: _modDef19723 };
({ uri: _modDef19723 });
obj[3] = { uri: _modDef19724 };
CatIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef19724 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/CatIllocon.native.tsx");

export { CatIllocon };
