// Module ID: 19174
// Function ID: 19175
// Name: GoatIllocon
// Dependencies: [19, 21, 19175, 19176, 19177, 6902, 5906, 2]
// Exports: GoatIllocon

// Module 19174 (GoatIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5906 */;
import react_native from "react-native" /* 6902 */;
import _modDef19175 from "module_19175" /* 19175 */;
import _modDef19176 from "module_19176" /* 19176 */;
import _modDef19177 from "module_19177" /* 19177 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19175 };
obj[1] = obj2;
obj[2] = { uri: _modDef19176 };
({ uri: _modDef19176 });
obj[3] = { uri: _modDef19177 };
({ uri: _modDef19177 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/GoatIllocon.native.tsx");

export function GoatIllocon(size) {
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
