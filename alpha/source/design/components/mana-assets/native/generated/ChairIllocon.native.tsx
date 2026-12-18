// Module ID: 13950
// Function ID: 13951
// Name: ChairIllocon
// Dependencies: [19, 21, 13951, 13952, 13953, 7052, 6051, 2]
// Exports: ChairIllocon

// Module 13950 (ChairIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6051 */;
import react_native from "react-native" /* 7052 */;
import _modDef13951 from "module_13951" /* 13951 */;
import _modDef13952 from "module_13952" /* 13952 */;
import _modDef13953 from "module_13953" /* 13953 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef13951 };
obj[1] = obj2;
obj[2] = { uri: _modDef13952 };
({ uri: _modDef13952 });
obj[3] = { uri: _modDef13953 };
({ uri: _modDef13953 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ChairIllocon.native.tsx");

export function ChairIllocon(size) {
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
  obj2 = num(7052);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
