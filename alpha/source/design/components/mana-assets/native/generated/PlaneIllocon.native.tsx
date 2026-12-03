// Module ID: 20987
// Function ID: 20988
// Name: PlaneIllocon
// Dependencies: [19, 21, 20988, 13223, 20989, 6859, 5866, 2]
// Exports: PlaneIllocon

// Module 20987 (PlaneIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5866 */;
import react_native from "react-native" /* 6859 */;
import _modDef13223 from "module_13223" /* 13223 */;
import _modDef20988 from "module_20988" /* 20988 */;
import _modDef20989 from "module_20989" /* 20989 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20988 };
obj[1] = obj2;
obj[2] = { uri: _modDef13223 };
({ uri: _modDef13223 });
obj[3] = { uri: _modDef20989 };
({ uri: _modDef20989 });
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
  obj2 = num(6859);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
