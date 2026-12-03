// Module ID: 19292
// Function ID: 19293
// Name: FrogIllocon
// Dependencies: [19, 21, 19293, 19294, 19295, 6859, 5866, 2]
// Exports: FrogIllocon

// Module 19292 (FrogIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5866 */;
import react_native from "react-native" /* 6859 */;
import _modDef19293 from "module_19293" /* 19293 */;
import _modDef19294 from "module_19294" /* 19294 */;
import _modDef19295 from "module_19295" /* 19295 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19293 };
obj[1] = obj2;
obj[2] = { uri: _modDef19294 };
({ uri: _modDef19294 });
obj[3] = { uri: _modDef19295 };
({ uri: _modDef19295 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/FrogIllocon.native.tsx");

export function FrogIllocon(size) {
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
