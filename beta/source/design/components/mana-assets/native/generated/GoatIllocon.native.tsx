// Module ID: 18752
// Function ID: 18753
// Name: GoatIllocon
// Dependencies: [19, 21, 18753, 18754, 18755, 7262, 5731, 2]
// Exports: GoatIllocon

// Module 18752 (GoatIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5731 */;
import react_native from "react-native" /* 7262 */;
import _modDef18753 from "module_18753" /* 18753 */;
import _modDef18754 from "module_18754" /* 18754 */;
import _modDef18755 from "module_18755" /* 18755 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef18753 };
obj[1] = obj2;
obj[2] = { uri: _modDef18754 };
({ uri: _modDef18754 });
obj[3] = { uri: _modDef18755 };
({ uri: _modDef18755 });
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
  obj2 = num(7262);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
