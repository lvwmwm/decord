// Module ID: 14357
// Function ID: 14358
// Name: LeafIllocon
// Dependencies: [19, 21, 14358, 14359, 14360, 7123, 6122, 2]

// Module 14357 (LeafIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef14358 from "module_14358" /* 14358 */;
import _modDef14359 from "module_14359" /* 14359 */;
import _modDef14360 from "module_14360" /* 14360 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class LeafIllocon {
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
let obj2 = { uri: _modDef14358 };
obj[1] = obj2;
obj[2] = { uri: _modDef14359 };
({ uri: _modDef14359 });
obj[3] = { uri: _modDef14360 };
LeafIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef14360 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/LeafIllocon.native.tsx");

export { LeafIllocon };
