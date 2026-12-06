// Module ID: 19158
// Function ID: 19159
// Name: BeeIllocon
// Dependencies: [19, 21, 19159, 19160, 19161, 6899, 5903, 2]
// Exports: BeeIllocon

// Module 19158 (BeeIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5903 */;
import react_native from "react-native" /* 6899 */;
import _modDef19159 from "module_19159" /* 19159 */;
import _modDef19160 from "module_19160" /* 19160 */;
import _modDef19161 from "module_19161" /* 19161 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19159 };
obj[1] = obj2;
obj[2] = { uri: _modDef19160 };
({ uri: _modDef19160 });
obj[3] = { uri: _modDef19161 };
({ uri: _modDef19161 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/BeeIllocon.native.tsx");

export function BeeIllocon(size) {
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
