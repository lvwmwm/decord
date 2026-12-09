// Module ID: 19170
// Function ID: 19171
// Name: SnailIllocon
// Dependencies: [19, 21, 19171, 19172, 19173, 6902, 5906, 2]
// Exports: SnailIllocon

// Module 19170 (SnailIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5906 */;
import react_native from "react-native" /* 6902 */;
import _modDef19171 from "module_19171" /* 19171 */;
import _modDef19172 from "module_19172" /* 19172 */;
import _modDef19173 from "module_19173" /* 19173 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19171 };
obj[1] = obj2;
obj[2] = { uri: _modDef19172 };
({ uri: _modDef19172 });
obj[3] = { uri: _modDef19173 };
({ uri: _modDef19173 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/SnailIllocon.native.tsx");

export function SnailIllocon(size) {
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
  obj2 = num(6902);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
