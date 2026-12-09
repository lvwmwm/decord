// Module ID: 19236
// Function ID: 19237
// Name: GoatIllocon
// Dependencies: [19, 21, 19237, 19238, 19239, 6917, 5921, 2]
// Exports: GoatIllocon

// Module 19236 (GoatIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5921 */;
import react_native from "react-native" /* 6917 */;
import _modDef19237 from "module_19237" /* 19237 */;
import _modDef19238 from "module_19238" /* 19238 */;
import _modDef19239 from "module_19239" /* 19239 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19237 };
obj[1] = obj2;
obj[2] = { uri: _modDef19238 };
({ uri: _modDef19238 });
obj[3] = { uri: _modDef19239 };
({ uri: _modDef19239 });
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
  obj2 = num(6917);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
