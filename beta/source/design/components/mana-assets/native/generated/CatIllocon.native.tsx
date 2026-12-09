// Module ID: 19186
// Function ID: 19187
// Name: CatIllocon
// Dependencies: [19, 21, 19187, 19188, 19189, 6902, 5906, 2]
// Exports: CatIllocon

// Module 19186 (CatIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5906 */;
import react_native from "react-native" /* 6902 */;
import _modDef19187 from "module_19187" /* 19187 */;
import _modDef19188 from "module_19188" /* 19188 */;
import _modDef19189 from "module_19189" /* 19189 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19187 };
obj[1] = obj2;
obj[2] = { uri: _modDef19188 };
({ uri: _modDef19188 });
obj[3] = { uri: _modDef19189 };
({ uri: _modDef19189 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/CatIllocon.native.tsx");

export function CatIllocon(size) {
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
