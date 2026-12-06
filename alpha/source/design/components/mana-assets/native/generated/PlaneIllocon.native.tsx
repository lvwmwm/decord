// Module ID: 20830
// Function ID: 20831
// Name: PlaneIllocon
// Dependencies: [19, 21, 20831, 13350, 20832, 6899, 5903, 2]
// Exports: PlaneIllocon

// Module 20830 (PlaneIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5903 */;
import react_native from "react-native" /* 6899 */;
import _modDef13350 from "module_13350" /* 13350 */;
import _modDef20831 from "module_20831" /* 20831 */;
import _modDef20832 from "module_20832" /* 20832 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20831 };
obj[1] = obj2;
obj[2] = { uri: _modDef13350 };
({ uri: _modDef13350 });
obj[3] = { uri: _modDef20832 };
({ uri: _modDef20832 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/PlaneIllocon.native.tsx");

export function PlaneIllocon(size) {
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
  obj2 = num(6899);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
